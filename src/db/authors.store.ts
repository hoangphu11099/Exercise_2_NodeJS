import type { Author } from "../models/authors.model.js";

export const authors: Author[] = [
  { id: 1, name: "Haruki Murakami", country: "Japan", birthYear: 1949 },
  { id: 2, name: "George Orwell", country: "UK", birthYear: 1903 },
];

let nextAuthorId =
  authors.length > 0 ? Math.max(...authors.map((a) => a.id)) + 1 : 1;

export function getNextAuthorId(): number {
  return nextAuthorId++;
}
