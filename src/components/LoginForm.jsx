import { Input } from "./atoms/Input";

export const LoginForm = () => {

	const handleSubmit = (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		const data = Object.fromEntries(formData.entries());
		console.log(data);
	};

	return (
			<form 
			onSubmit={handleSubmit}
			className="max-w-md mx-auto p-6 border border-gray-200 rounded-xl shadow-lg flex flex-col gap-6 bg-white">
			<h2 className="text-2xl font-bold text-center mb-2 text-gray-800">Iniciar sesión</h2>
			<Input type="text" name="username" className="w-full" placeholder="Username">
				Username
			</Input>
			<Input type="password" name="password" className="w-full" placeholder="Password">
				Password
			</Input>
			<button 
				type="submit"
				className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
				Iniciar sesión
			</button>
		</form>
	);
};