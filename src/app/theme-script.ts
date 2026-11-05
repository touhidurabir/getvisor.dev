// Runs in <head> before the first paint. It applies the theme the visitor
// picked earlier, if any; without one, tokens.css follows
// prefers-color-scheme. Every storage access is wrapped: localStorage can
// throw in private windows or with site data blocked.
export const THEME_STORAGE_KEY = "visor-theme";

export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
