import type { Author } from "../../models/authors.model.js";
export declare function getAllAuthors(): Author[];
export declare function getAuthorById(id: number): Author | undefined;
export declare function createAuthor(data: Omit<Author, "id">): Author;
export declare function updateAuthor(id: number, data: Partial<Omit<Author, "id">>): Author | undefined;
export declare function deleteAuthor(id: number): boolean;
//# sourceMappingURL=authors.services.d.ts.map