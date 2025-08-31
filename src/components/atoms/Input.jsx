import { useState } from "react";

export const Input = ({children, type = 'text', id, name, value }) => {
	const [inputType, setInputType] = useState(type);
	const [inputChildren, setInputChildren] = useState('Show');

	const setId = id ? id : type;
	const setName = name ? name : type;

	const showText = () => {
		if (inputType === 'password') {
			setInputType('text');
			setInputChildren('Hide');
		} else {
			setInputType('password');
			setInputChildren('Show');
		}
	};

	const passClasses = type === 'password' ? 'pr-10' : '';

	const PassBtn = () => (type === 'password' 
		? <button className="absolute top-1/2 right-1" type="button" onClick={showText}>{inputChildren}</button> 
		: <></>);

	return (
		<div className="relative flex flex-col gap-1">
			<label htmlFor={setId}
				className="text-sm font-medium text-gray-700">
				{children}
			</label>
			<input 
				type={inputType}
				name={setName} 
				id={setId}
				value={value}
				className={`border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${passClasses}`}
			/>
			<PassBtn />
		</div>
	);
};