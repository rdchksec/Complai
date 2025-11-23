export default [
	{
		type: "function",
		name: "DEFAULT_ADMIN_ROLE",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "NETWORK",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "SUBNETWORK",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "SUBNETWORK_IDENTIFIER",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "uint96",
				internalType: "uint96",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "UPDATE_IS_DOWN_TYPEHASH",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "buyInsurance",
		inputs: [
			{
				name: "positionId",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "claimInsurance",
		inputs: [
			{
				name: "positionId",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "collateral",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "getRoleAdmin",
		inputs: [
			{
				name: "role",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		outputs: [
			{
				name: "",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "grantRole",
		inputs: [
			{
				name: "role",
				type: "bytes32",
				internalType: "bytes32",
			},
			{
				name: "account",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "hasRole",
		inputs: [
			{
				name: "role",
				type: "bytes32",
				internalType: "bytes32",
			},
			{
				name: "account",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [
			{
				name: "",
				type: "bool",
				internalType: "bool",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "initialize",
		inputs: [
			{
				name: "params",
				type: "tuple",
				internalType: "struct PositionInsurance.InitParams",
				components: [
					{
						name: "settlement_",
						type: "address",
						internalType: "address",
					},
					{
						name: "collateral_",
						type: "address",
						internalType: "address",
					},
					{
						name: "messageExpiry_",
						type: "uint32",
						internalType: "uint32",
					},
					{
						name: "policyPremium_",
						type: "uint256",
						internalType: "uint256",
					},
					{
						name: "policyPayout_",
						type: "uint256",
						internalType: "uint256",
					},
					{
						name: "votingPowers",
						type: "address",
						internalType: "address",
					},
				],
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "isPositionDown",
		inputs: [
			{
				name: "positionId",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		outputs: [
			{
				name: "",
				type: "bool",
				internalType: "bool",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "messageExpiry",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "uint48",
				internalType: "uint48",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "policies",
		inputs: [
			{
				name: "",
				type: "bytes32",
				internalType: "bytes32",
			},
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [
			{
				name: "",
				type: "uint8",
				internalType: "enum PositionInsurance.PolicyStatus",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "policyPayout",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "uint256",
				internalType: "uint256",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "policyPremium",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "uint256",
				internalType: "uint256",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "positions",
		inputs: [
			{
				name: "",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		outputs: [
			{
				name: "status",
				type: "uint8",
				internalType: "enum PositionInsurance.ServiceStatus",
			},
			{
				name: "policiesSold",
				type: "uint128",
				internalType: "uint128",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "renounceRole",
		inputs: [
			{
				name: "role",
				type: "bytes32",
				internalType: "bytes32",
			},
			{
				name: "callerConfirmation",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "revokeRole",
		inputs: [
			{
				name: "role",
				type: "bytes32",
				internalType: "bytes32",
			},
			{
				name: "account",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "settlement",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "staticDelegateCall",
		inputs: [
			{
				name: "target",
				type: "address",
				internalType: "address",
			},
			{
				name: "data",
				type: "bytes",
				internalType: "bytes",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "supportsInterface",
		inputs: [
			{
				name: "interfaceId",
				type: "bytes4",
				internalType: "bytes4",
			},
		],
		outputs: [
			{
				name: "",
				type: "bool",
				internalType: "bool",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "updateIsDownStatus",
		inputs: [
			{
				name: "serviceId",
				type: "bytes32",
				internalType: "bytes32",
			},
			{
				name: "isDown",
				type: "bool",
				internalType: "bool",
			},
			{
				name: "epoch",
				type: "uint48",
				internalType: "uint48",
			},
			{
				name: "proof",
				type: "bytes",
				internalType: "bytes",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "withdrawPremiums",
		inputs: [
			{
				name: "to",
				type: "address",
				internalType: "address",
			},
			{
				name: "amount",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "event",
		name: "InitSubnetwork",
		inputs: [
			{
				name: "network",
				type: "address",
				indexed: false,
				internalType: "address",
			},
			{
				name: "subnetworkId",
				type: "uint96",
				indexed: false,
				internalType: "uint96",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "Initialized",
		inputs: [
			{
				name: "version",
				type: "uint64",
				indexed: false,
				internalType: "uint64",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "InsuranceClaimed",
		inputs: [
			{
				name: "positionId",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
			{
				name: "buyer",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "payout",
				type: "uint256",
				indexed: false,
				internalType: "uint256",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "InsurancePurchased",
		inputs: [
			{
				name: "positionId",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
			{
				name: "buyer",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "premium",
				type: "uint256",
				indexed: false,
				internalType: "uint256",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "IsDownUpdated",
		inputs: [
			{
				name: "serviceId",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
			{
				name: "isDown",
				type: "bool",
				indexed: false,
				internalType: "bool",
			},
			{
				name: "epoch",
				type: "uint48",
				indexed: false,
				internalType: "uint48",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "RoleAdminChanged",
		inputs: [
			{
				name: "role",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
			{
				name: "previousAdminRole",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
			{
				name: "newAdminRole",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "RoleGranted",
		inputs: [
			{
				name: "role",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
			{
				name: "account",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "sender",
				type: "address",
				indexed: true,
				internalType: "address",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "RoleRevoked",
		inputs: [
			{
				name: "role",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
			{
				name: "account",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "sender",
				type: "address",
				indexed: true,
				internalType: "address",
			},
		],
		anonymous: false,
	},
	{
		type: "error",
		name: "AccessControlBadConfirmation",
		inputs: [],
	},
	{
		type: "error",
		name: "AccessControlUnauthorizedAccount",
		inputs: [
			{
				name: "account",
				type: "address",
				internalType: "address",
			},
			{
				name: "neededRole",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
	},
	{
		type: "error",
		name: "BuyWindowClosed",
		inputs: [],
	},
	{
		type: "error",
		name: "InsufficientCoverage",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidEpoch",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidInitialization",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidMessageSignature",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidPolicy",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidPosition",
		inputs: [],
	},
	{
		type: "error",
		name: "NetworkManager_InvalidNetwork",
		inputs: [],
	},
	{
		type: "error",
		name: "NotDown",
		inputs: [],
	},
	{
		type: "error",
		name: "NotInitializing",
		inputs: [],
	},
	{
		type: "error",
		name: "PolicyAlreadyPurchased",
		inputs: [],
	},
	{
		type: "error",
		name: "PolicyNotFound",
		inputs: [],
	},
	{
		type: "error",
		name: "SafeERC20FailedOperation",
		inputs: [
			{
				name: "token",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "Unauthorized",
		inputs: [],
	},
] as const;
