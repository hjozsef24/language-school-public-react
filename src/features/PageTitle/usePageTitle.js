import { useEffect, useState } from 'react';
import useHtmlDocumentTitle from '../HtmlDocumentTitle/useHtmlDocumentTitle';
import AppContextConfig from '../AppContext/AppContextConfig';

const usePageTitle = (title) => {
	const [pageTitle, setPageTitle] = useState(title);
	const { setHtmlDocumentTitle } = useHtmlDocumentTitle();

	useEffect(() => {
		if (false === AppContextConfig.update_html_document_title_on_page_title_change) return;
		setHtmlDocumentTitle(
			`${AppContextConfig.html_document_title_prefix}${AppContextConfig.html_document_title_prefix_separator}${pageTitle}`
		);
	}, [pageTitle, setHtmlDocumentTitle]);

	useEffect(() => {
		if (title) setPageTitle(title);
	}, [title]);

	return { pageTitle, setPageTitle };
};

export default usePageTitle;
