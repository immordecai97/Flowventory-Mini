import { AppLayout } from "./components/layouts/AppLayout";
import { Navbar } from "./components/Navbar";

export const App = ({router}) => {
	return (
			<AppLayout>
				<Navbar />
				{router}
			</AppLayout>
	);
}
