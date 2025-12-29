import { cloneElement } from 'react';
import useAppContext from '../AppContext/useAppContext';
import useLocalisation from '../Localisation/useLocalisation';

const languageModule = 'Global';

const LanguageSelector = ({ children }) => {
	const { currentLanguageKey, setCurrentLanguageKey, AppContextConfig } = useAppContext();
	const { _t } = useLocalisation(languageModule);

	const handleLanguageChange = (e) => {
		setCurrentLanguageKey(e.target.value);
	};

	const items = [];
	AppContextConfig.language_keys.map((languageKey) => {
		items.push({ key: languageKey, value: _t(`Global.${languageKey}`) });
	});

	if ('function' === typeof children) {
		return children({ value: currentLanguageKey, onChange: handleLanguageChange, items });
	}

	const _children = Array.isArray(children) ? children : [children];
	const renderChildren = _children.map((child) => {
		return cloneElement(child, {
			key: Date.now(),
			value: currentLanguageKey,
			onChange: handleLanguageChange,
			items: items,
		});
	});

	return renderChildren;
};
export default LanguageSelector;
