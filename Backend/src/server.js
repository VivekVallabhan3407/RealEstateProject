
const app = require("./app");
const { db } = require("./prisma/db");

const PORT = 5000;

async function startServer() {
    try {
        await db.connect();

        console.log("Database connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

startServer();
