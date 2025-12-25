import * as AuthorService from "../services/authors.services.js";
const currentYear = new Date().getFullYear();
function validateId(id, res) {
    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "id must be a positive integer" });
        return false;
    }
    return true;
}
export function getAll(req, res) {
    res.json(AuthorService.getAllAuthors());
}
export function getById(req, res) {
    const id = Number(req.params.id);
    if (!validateId(id, res))
        return;
    const author = AuthorService.getAuthorById(id);
    if (!author)
        return res.status(404).json({ error: "Author not found" });
    res.json(author);
}
export function create(req, res) {
    const { name, country, birthYear } = req.body;
    if (!name || !country || !birthYear) {
        return res.status(400).json({ error: "Missing fields" });
    }
    if (birthYear >= currentYear) {
        return res
            .status(400)
            .json({ error: "birthYear must be less than current year" });
    }
    const author = AuthorService.createAuthor({
        name,
        country,
        birthYear,
    });
    res.status(201).json(author);
}
export function update(req, res) {
    const id = Number(req.params.id);
    if (!validateId(id, res))
        return;
    if (req.body.birthYear !== undefined && req.body.birthYear >= currentYear) {
        return res
            .status(400)
            .json({ error: "birthYear must be less than current year" });
    }
    const updated = AuthorService.updateAuthor(id, req.body);
    if (!updated)
        return res.status(404).json({ error: "Author not found" });
    res.json(updated);
}
export function remove(req, res) {
    const id = Number(req.params.id);
    if (!validateId(id, res))
        return;
    const deleted = AuthorService.deleteAuthor(id);
    if (!deleted)
        return res.status(404).json({ error: "Author not found" });
    res.status(204).send();
}
//# sourceMappingURL=authors.controller.js.map