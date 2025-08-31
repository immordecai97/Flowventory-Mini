import { Routes, Route, Outlet, Navigate } from "react-router";
import { useAuthStore } from "../store/auth.store";
// Public pages
import { Home } from "../pages/public/Home";
// Restricted pages
import { Login } from "../pages/restricted/Login";
import { Register } from "../pages/restricted/Register";
// Protected pages
import { Dashboard } from "../pages/protected/Dashboard";

const RestrictedRoutes = ({authState}) => ( authState ? <Navigate to="/not-found" /> : <Outlet /> );
const ProtectedRoutes = ({authState}) => ( authState ? <Outlet /> : <Navigate to="/not-found" /> );

export const RouterConfig = () => {
	const { isAuthenticated } = useAuthStore();

	return (
		<Routes>
			{/* Public routes */}
			<Route path="/" element={<Home />} /> 
			<Route path="/not-found" element={<h1>404 - Not Found!</h1>} />
			<Route path="*" element={<Navigate to="/not-found" />} />

			{/* Restricted routes */}
			<Route element={<RestrictedRoutes authState={isAuthenticated} />}>
				{/* Auth routes */}
				<Route path="/auth">
					<Route path="login" element={<Login />} />
					<Route path="register" element={<Register />} />
				</Route>
			</Route>

			{/* Protected routes */}
			<Route element={<ProtectedRoutes authState={isAuthenticated} />}>
				<Route path=":id?/:username?" element={<Dashboard />} />
			</Route>
		</Routes>
	);
};