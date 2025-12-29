export const getLanguageCode = (languageName) => {
    const languageMapping = {
      Angol: 'en',
      Spanyol: 'es',
    };
  
    return languageMapping[languageName] || null;
};