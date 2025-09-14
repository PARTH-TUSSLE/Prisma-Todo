import { PrismaClient } from "@prisma/client";
import express from "express";
const app = express();
const client = new PrismaClient();
app.use(express.json());
app.listen(8000, () => {
    console.log(`Server listening on port 8000`);
});
app.post("/user", async (req, res) => {
    const { username, password, city } = req.body;
    await client.user.create({
        data: {
            username: username,
            password: password,
            city: city,
        },
    });
    res.json({
        msg: "User added successfully!"
    });
});
app.get("/", async (req, res) => {
    const user = await client.user.findMany({});
    res.json({
        user
    });
});
app.get("/todo/:id", async (req, res) => {
    const { id } = req.params;
    const todos = await client.todo.findFirst({
        where: {
            userId: parseInt(id)
        }
    });
    res.json({
        todos
    });
});
//# sourceMappingURL=index.js.map