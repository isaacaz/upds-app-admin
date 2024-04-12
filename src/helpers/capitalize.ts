export const capitalize = (cadena: string) => {
    const palabras = cadena.split(" ");
    const palabrasCapitalizadas = palabras.map((palabra) => {
        return palabra.charAt(0).toUpperCase() + palabra.slice(1);
    });
    return palabrasCapitalizadas.join(" ");
};