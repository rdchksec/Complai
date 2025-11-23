import { useIsInitialized, useIsSignedIn } from "@coinbase/cdp-hooks";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Spinner } from "./components/ui/spinner";
import { useCountrySelection } from "./hooks/use-country-selection";
import CountrySelect from "./pages/CountrySelect";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Portfolio from "./pages/Portfolio";
import Wallet from "./pages/Wallet";

export const Router = () => {
	const { isInitialized } = useIsInitialized();
	const { isSignedIn } = useIsSignedIn();
	const [country] = useCountrySelection();

	const ProtectedRoute = ({
		element,
		requireCountry = true,
	}: {
		element: JSX.Element;
		requireCountry?: boolean;
	}) => {
		if (!isSignedIn) {
			return <Navigate to="/" replace />;
		}

		if (requireCountry && !country) {
			return <Navigate to="/country-select" replace />;
		}

		return element;
	};

	if (!isInitialized) {
		return (
			<div className="flex items-center justify-center w-full h-screen">
				<Spinner className="size-20 text-primary" />
			</div>
		);
	}

	return (
		<BrowserRouter>
			<Routes>
				<Route
					path="/"
					element={
						isSignedIn ? (
							country ? (
								<Navigate to="/dashboard" replace />
							) : (
								<Navigate to="/country-select" replace />
							)
						) : (
							<Login />
						)
					}
				/>
				<Route
					path="/country-select"
					element={
						<ProtectedRoute
							requireCountry={false}
							element={<CountrySelect />}
						/>
					}
				/>
				<Route
					path="/dashboard"
					element={<ProtectedRoute element={<Dashboard />} />}
				/>
				<Route
					path="/portfolio"
					element={<ProtectedRoute element={<Portfolio />} />}
				/>
				<Route
					path="/wallet"
					element={<ProtectedRoute element={<Wallet />} />}
				/>
				{/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
				<Route
					path="*"
					element={
						isSignedIn ? (
							country ? (
								<NotFound />
							) : (
								<Navigate to="/country-select" replace />
							)
						) : (
							<Navigate to="/" replace />
						)
					}
				/>
			</Routes>
		</BrowserRouter>
	);
};
