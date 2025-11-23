import complaiAbi from "@/abi/complaiAbi";
import poolAbi from "@/abi/poolAbi";
import { ADDRESSES, CONFIG } from "@/config";
import { encodeAbiParameters, erc20Abi, keccak256, zeroAddress } from "viem";
import { waitForTransactionReceipt } from "viem/actions";
import { sepolia } from "viem/chains";
import {
	useClient,
	useConnection,
	useReadContracts,
	useWriteContract,
} from "wagmi";

export function useAaveDepositUsdc({
	token,
	insured,
}: {
	token: "USDC" | "WETH";
	insured: boolean;
}) {
	const { address } = useConnection();
	const client = useClient({ chainId: sepolia.id });
	const { data: [balance, allowance] = [0n, 0n] } = useReadContracts({
		// @ts-ignore
		contracts: [
			{
				chainId: sepolia.id,
				address: ADDRESSES[token],
				abi: erc20Abi,
				functionName: "balanceOf",
				args: [address!],
			},
			{
				chainId: sepolia.id,
				address: ADDRESSES[token],
				abi: erc20Abi,
				functionName: "allowance",
				args: [address!, ADDRESSES.AAVE_POOL],
			},
		],
		query: {
			enabled: !!address,
			select: (data) => [data[0]?.result, data[1]?.result],
		},
	});
	const { writeContractAsync: writeApprove } = useWriteContract();
	const { writeContractAsync: writeSupply } = useWriteContract();
	const { writeContractAsync: writeInsure } = useWriteContract();

	async function deposit(amount: bigint) {
		if (!address) throw new Error("No wallet");

		if (!allowance || allowance < amount) {
			const txHash = await writeApprove({
				account: address,
				chain: sepolia,
				address: ADDRESSES[token],
				abi: erc20Abi,
				functionName: "approve",
				args: [ADDRESSES.AAVE_POOL, amount],
			});

			await waitForTransactionReceipt(client, { hash: txHash });
		}

		if (insured) {
			const txHash = await writeApprove({
				account: address,
				chain: sepolia,
				address: ADDRESSES[token],
				abi: erc20Abi,
				functionName: "approve",
				args: [ADDRESSES.INSURANCE, CONFIG.policyPremium],
			});

			await waitForTransactionReceipt(client, { hash: txHash });

			const positionId = keccak256(
				encodeAbiParameters(
					[
						{ type: "uint256" },
						{ type: "address" },
						{ type: "address" },
						{ type: "address" },
						{ type: "address" },
					],
					[
						11155111n,
						ADDRESSES.AAVE_POOL,
						address,
						ADDRESSES[token],
						zeroAddress,
					],
				),
			);

			writeInsure({
				account: address,
				chain: sepolia,
				address: ADDRESSES.INSURANCE,
				abi: complaiAbi,
				functionName: "buyInsurance",
				args: [positionId],
			});
		}

		const tx = await writeSupply({
			account: address,
			chain: sepolia,
			address: ADDRESSES.AAVE_POOL,
			abi: poolAbi,
			functionName: "supply",
			args: [ADDRESSES[token], amount, address, 0],
		});

		return tx;
	}

	return { deposit, balance };
}
