import { PrismaClient } from "@prisma/client";
const client = new PrismaClient();
async function createUser() {
    await client.user.create({
        data: {
            username: "Parth",
            password: "123456",
            city: "Karnal"
        },
    });
}
createUser();
//# sourceMappingURL=index.js.map