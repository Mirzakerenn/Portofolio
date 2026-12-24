export const THEME_STORAGE_KEY = "theme";

/**
 * Dijalankan inline di <head> sebelum render pertama agar tidak ada kedipan tema.
 * Urutan: preferensi tersimpan (localStorage) → preferensi sistem → light.
 */
export const themeInitScript = `(function(){var t;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t})();`;
