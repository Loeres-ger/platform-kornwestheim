// Adressen innerhalb der Website. Auf GitHub Pages liegt die Seite in einem Unterordner
// (/platform-kornwestheim), auf der eigenen Domain später direkt unter /.
// Darum nie "/karte" fest schreiben, sondern url("/karte").
export const basisPfad = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (pfad: string) => `${basisPfad}${pfad}`;
