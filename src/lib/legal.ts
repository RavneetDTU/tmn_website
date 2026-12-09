import legal from "../data/legal.json";

export const legalUpdated = legal.updated;
export const legalEmail = legal.email;
export const allLegalDocs = legal.docs;

export type LegalDoc = (typeof legal.docs)[number];

export function legalDocsById(ids: readonly string[]) {
  return ids.map((id) => {
    const doc = legal.docs.find((item) => item.id === id);
    if (!doc) {
      throw new Error(`Missing legal document: ${id}`);
    }
    return doc;
  });
}
