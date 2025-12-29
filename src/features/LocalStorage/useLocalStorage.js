import { useState } from 'react';

export default function useLocalStorage(key, initialValue = undefined) {
	const [value, setValue] = useState(() => {
		if (initialValue === 'undefined') {
			localStorage.removeItem(key);
			return undefined;
		}
		const storedValue = localStorage.getItem(key);
		if (!storedValue) localStorage.setItem(key, JSON.stringify(initialValue));
		return storedValue ? JSON.parse(storedValue) : initialValue;
	});

	const setStoredValue = (newValue) => {
		setValue(newValue);
		if (newValue === 'undefined') return localStorage.removeItem(key);
		localStorage.setItem(key, JSON.stringify(newValue));
	};

	return [value, setStoredValue];
}
