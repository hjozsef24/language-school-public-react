import { useCallback, useEffect } from 'react';
import AuthContext from './AuthContext';
import useLocalStorage from '../../LocalStorage/useLocalStorage';

export default function AuthContextProvider({ children }) {
	const [auth, setAuth] = useLocalStorage('auth', false);
	const [user, setUser] = useLocalStorage('user', null);
	const [userToken, setUserToken] = useLocalStorage('userToken', null);

	const resetAuth = useCallback(() => {
		setAuth(false);
		setUserToken(null);
		setUser(null);
	}, [setAuth, setUserToken, setUser]);

	useEffect(() => {
		const handleStorageCompromised = () => {
			console.warning('Storage compromised.');
			console.warning('Resetting auth.');
			resetAuth();
		};
		window.addEventListener('storage', handleStorageCompromised);
		return () => {
			window.removeEventListener('storage', handleStorageCompromised);
		};
	}, [resetAuth]);

	return (
		<AuthContext.Provider
			value={{
				auth,
				setAuth,
				user,
				setUser,
				userToken,
				setUserToken,
				resetAuth,
			}}>
			{children}
		</AuthContext.Provider>
	);
}
