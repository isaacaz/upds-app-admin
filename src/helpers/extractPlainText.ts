export const extractPlainText = (richText: string) => {
    const doc = new DOMParser().parseFromString(richText, "text/html");
    return doc.body.textContent || "";
};