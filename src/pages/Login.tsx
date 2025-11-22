import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { CONFIG } from "@/config";
import { AuthButton } from "@coinbase/cdp-react";

const Login = () => {
	return (
		<div className="min-h-screen flex items-center justify-center bg-muted p-4">
			<Card className="w-full max-w-md">
				<CardHeader className="space-y-1">
					<CardTitle className="text-3xl font-bold text-center text-primary">
						{CONFIG.appName}
					</CardTitle>
					<CardDescription className="text-center">
						Simplifying crypto tax compliance
					</CardDescription>
				</CardHeader>
				<CardContent className="justify-center flex">
					<AuthButton />
				</CardContent>
			</Card>
		</div>
	);
};

export default Login;
