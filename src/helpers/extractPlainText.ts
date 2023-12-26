export const extractPlainText = (richText: string) => {
  const doc = new DOMParser().parseFromString(richText, "text/html");

  let plainText = "";

  const body = doc.body;

  if (body) {
    for (let i = 0; i < body.childNodes.length; i++) {
      const node = body.childNodes[i];
      plainText += node.textContent || "";
      if (i < body.childNodes.length - 1) {
        plainText += " ";
      }
    }
  }

  return plainText;
};
