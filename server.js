import { startServer } from "./src/app.js";

const app = startServer();

app.listen(3000, () => {
    console.log(`Server berjalan di http://localhost:3000`);
});
