/** Marca `<u>` usada nos textos de prova para o sublinhado do caderno oficial. */
const MARCA = /<\/?u>/g;

export const semSublinhado = (texto: string) => texto.replace(MARCA, '');

export const soSeSublinhado = (texto?: string) => (texto?.includes('<u>') ? texto : undefined);

/** Divide o texto em trechos; os de índice ímpar são os sublinhados. */
export const trechosSublinhados = (texto: string) => texto.split(/<u>(.*?)<\/u>/s);
