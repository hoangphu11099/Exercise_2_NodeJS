import { authors, getNextAuthorId } from "../../db/authors.store.js";
export function getAllAuthors() {
    return authors;
}
export function getAuthorById(id) {
    return authors.find((a) => a.id === id);
}
export function createAuthor(data) {
    const newAuthor = {
        id: getNextAuthorId(),
        ...data,
    };
    authors.push(newAuthor);
    return newAuthor;
}
export function updateAuthor(id, data) {
    const author = authors.find((a) => a.id === id);
    if (!author)
        return undefined;
    Object.assign(author, data);
    return author;
}
export function deleteAuthor(id) {
    const index = authors.findIndex((a) => a.id === id);
    if (index === -1)
        return false;
    authors.splice(index, 1);
    return true;
}
//# sourceMappingURL=authors.services.js.map