import { useState, useEffect } from 'react';

export default function useHtmlDocumentTitle(initialValue = undefined) {
	const [title, setTitle] = useState(() => {
		if (null === initialValue || undefined === initialValue) {
			return document.title;
		}

		if ('function' === typeof initialValue) {
			return initialValue();
		}

		return initialValue;
	});

	useEffect(() => {
		document.title = title;
	}, [title]);

	return { htmlDocumentTitle: title, setHtmlDocumentTitle: setTitle };
}
