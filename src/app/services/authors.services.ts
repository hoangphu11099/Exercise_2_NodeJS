import { authors, getNextAuthorId } from "../../db/authors.store.js";
import type { Author } from "../../models/authors.model.js";

export function getAllAuthors(): Author[] {
  return authors;
}

export function getAuthorById(id: number): Author | undefined {
  return authors.find((a) => a.id === id);
}

export function createAuthor(data: Omit<Author, "id">): Author {
  const newAuthor: Author = {
    id: getNextAuthorId(),
    ...data,
  };
  authors.push(newAuthor);
  return newAuthor;
}

export function updateAuthor(
  id: number,
  data: Partial<Omit<Author, "id">>
): Author | undefined {
  const author = authors.find((a) => a.id === id);
  if (!author) return undefined;

  Object.assign(author, data);
  return author;
}

export function deleteAuthor(id: number): boolean {
  const index = authors.findIndex((a) => a.id === id);
  if (index === -1) return false;

  authors.splice(index, 1);
  return true;
}
