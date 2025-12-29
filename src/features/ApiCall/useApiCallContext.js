import { useContext } from 'react';
import ApiCallContext from './ApiCallContext';

export default function useApiCallContext() {
	return useContext(ApiCallContext);
}
