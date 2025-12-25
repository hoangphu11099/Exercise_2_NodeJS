import express from "express";
import * as AuthorController from "./app/controllers/authors.controller.js";
const app = express();
app.use(express.json());
app.get("/api/authors", AuthorController.getAll);
app.get("/api/authors/:id", AuthorController.getById);
app.post("/api/authors", AuthorController.create);
app.patch("/api/authors/:id", AuthorController.update);
app.delete("/api/authors/:id", AuthorController.remove);
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
//# sourceMappingURL=index.js.map