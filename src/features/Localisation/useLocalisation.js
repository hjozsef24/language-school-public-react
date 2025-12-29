import { useState, useEffect, useCallback } from 'react';
import useAppContext from '../AppContext/useAppContext';
import { useMemo } from 'react';

const useLocalisation = (languageFiles, langKey = undefined) => {
	const [strings, setStrings] = useState({});
	const { currentLanguageKey } = useAppContext();

	const lang = useMemo(() => langKey || currentLanguageKey, [langKey, currentLanguageKey]);

	useEffect(() => {
		const _languageFiles = typeof languageFiles === 'string' ? [languageFiles] : languageFiles;
		if (!languageFiles.length) {
			console.error('No language files provided');
			return;
		}
		_languageFiles.map((file) => {
			import(`../../localisation/${file}.lang.json`)
				.then((data) => {
					const row = [];
					row[file] = { ...data.default };
					setStrings((prev) => ({ ...prev, ...row }));
				})
				.catch((err) => {
					console.error(err);
				});
		});
	}, [languageFiles, lang]);

	const _t = useCallback(
		(keyStr, placeholders = {}, default_value = '') => {
			const [module, key] = keyStr.split('.');
			let _str = strings?.[module]?.[lang]?.[key] || default_value;
			Object.keys(placeholders).forEach((placeholder) => {
				_str = _str.replace(`{${placeholder}}`, placeholders[placeholder]);
			});
			return _str;
		},
		[lang, strings]
	);

	const returnValues = useMemo(() => {
		let langStrings = {};
		Object.keys(strings).map((module) => {
			langStrings = { ...langStrings, [module]: strings[module][lang] };
		});

		return {
			_t,
			lang,
			strings: langStrings,
		};
	}, [_t, lang, strings]);

	return returnValues;
};

export default useLocalisation;
