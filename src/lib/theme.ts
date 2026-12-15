/**
 * Runs before first paint (inlined in <head>) so the page never flashes the
 * wrong theme: a saved choice wins, otherwise follow the system setting.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;
