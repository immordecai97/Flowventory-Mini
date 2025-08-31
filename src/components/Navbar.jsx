import { NavLink } from "react-router";
import { useAuthStore } from "../store/auth.store";

const navbarStyle = "flex gap-3 p-3 bg-gray-200";

export const Navbar = () => {
	const { isAuthenticated } = useAuthStore();

	const RestrictedLinks = () => (
		<>
			<NavLink to="/auth/login">Login</NavLink>
			<NavLink to="/auth/register">Register</NavLink>
		</>
	);
	const ProtectedLinks = () => (
		<>
			<NavLink to="/account">Dashboard</NavLink>
		</>
	);

	const ShowLinks = () =>  isAuthenticated ? <ProtectedLinks /> :  <RestrictedLinks />;

	return (
		<nav className={navbarStyle}>
			<NavLink to="/">Home</NavLink>
			<ShowLinks />
		</nav>
	);
};