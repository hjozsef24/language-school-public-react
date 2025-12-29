import { useState, useRef, useCallback } from 'react';
import axios from 'axios';
import * as yup from 'yup';

export const API_REQUEST_STATES = {
	IDLE: 'idle',
	LOADING: 'loading',
	ERROR: 'error',
	SUCCESS: 'success',
	ABORTED: 'aborted',
	FAILED: 'failed',
};

export function buildApiEndpointURL(url, segments = null, params = null) {
	if (segments) {
		Object.keys(segments).map((key) => {
			url = url.replace(`:${key}`, segments[key] || '');
		});
	}

	if (params) {
		let urlParams = {};
		Object.keys(params).map((key) => {
			if (params[key]) urlParams[key] = params[key];
		});
		if (Object.keys(urlParams).length) url += `?${new URLSearchParams(urlParams).toString()}`;
	}

	return url;
}

export default function useApiCall(apiDefinition, authToken = null, onAuthError = undefined) {
	const [state, setState] = useState(API_REQUEST_STATES.IDLE);
	const [httpStatus, setHttpStatus] = useState();
	const [response, setResponse] = useState();
	const [error, setError] = useState();
	const [data, setData] = useState();
	const abortController = useRef();

	const reset = useCallback(() => {
		setState(API_REQUEST_STATES.IDLE);
		setResponse(undefined);
		setError(undefined);
		setData(undefined);
		setHttpStatus(undefined);
	}, []);

	const handleAuthError = useCallback(
		(httpStatus, response, error, data) => {
			if (typeof onAuthError === 'function') return onAuthError({ httpStatus, response, error, data });
			console.log('Auth error handler is not defined, running default handler');
		},
		[onAuthError]
	);

	const sendRequest = useCallback(
		(config) => {
			const configSchema = yup.object().shape({
				method: yup.string().oneOf(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).required(),
				url: yup.string().url().required(),
				authToken: yup.string().nullable(),
				body: yup
					.mixed()
					.test(
						"is-valid-body",
						"Body must be an object or FormData",
						(value) => {
							return (
								value === null ||
								typeof value === "object" ||
								value instanceof FormData
							);
						}
					)
					.nullable()
					.default(null),
			});

			try {
				configSchema.validateSync(config);
			} catch (error) {
				console.error(error.message);
				throw new Error('ERR_INVALID_CONFIG');
			}

			const { method, url, authToken, body } = config;

			abortController.current?.abort();
			abortController.current = new AbortController();

			setState(API_REQUEST_STATES.LOADING);
			return axios({
				signal: abortController.current.signal,
				url: url,
				method: method,
				headers: {
					Authorization: authToken ? `Bearer ${authToken}` : null,
				},
				data: body,
			})
				.then((response) => {
					setState(API_REQUEST_STATES.SUCCESS);
					setResponse(response);
					setData(response.data);
					setHttpStatus(response.status);
					return response.data;
				})
				.catch((error) => {
					switch (error?.code) {
						case 'ERR_CANCELED':
							// setState(API_REQUEST_STATES.ABORTED);
							break;
						case 'ERR_NETWORK':
							setState(API_REQUEST_STATES.FAILED);
							break;
						default:
							setState(API_REQUEST_STATES.ERROR);
					}

					if ([401, 403].includes(error?.response?.status)) {
						handleAuthError(error?.response?.status, error?.response, error?.response?.data);
					}

					setResponse(error.response);
					setHttpStatus(error?.response?.status);
					setError(error?.message);
					setData(undefined);
				});
		},
		[handleAuthError]
	);

	const request = useCallback(
		(segments = null, params = null, body = null) => {
			if ('undefined' === typeof apiDefinition) throw new Error('MISSING_API_DEFINITION');

			const apiCallURL = buildApiEndpointURL(`${apiDefinition.baseURL}${apiDefinition.uri}`, segments, params);

			try {
				return sendRequest({
					method: apiDefinition.method,
					url: apiCallURL,
					authToken: authToken,
					body: body,
				});
			} catch (error) {
				error.name === 'ERR_INVALID_CONFIG' && console.error('Invalid API call configuration');
				return;
			}
		},
		[apiDefinition, authToken, sendRequest]
	);

	const cancel = () => {
		abortController.current?.abort();
	};

	const mutate = (fn) => {
		setData(fn);
	};

	return {
		state,
		isLoading: state === API_REQUEST_STATES.LOADING,
		isError: state === (API_REQUEST_STATES.ERROR || API_REQUEST_STATES.FAILED),
		isAborted: state === API_REQUEST_STATES.ABORTED,
		httpStatus,
		response,
		error,
		data,
		reset,
		request,
		cancel,
		mutate,
	};
}
