import "dotenv/config";
import express from "express"
import authRouter from "./auth/auth.js"
import { API_VERSION, API_PREFIX } from "./constants/api.js";
import connectToDB from "./database/mongodb.js"
import productRouter from "./routes/product.js"

const app = express();
const PORT = process.env.APP_PORT || 3000;

connectToDB();

app.use(express.json());
app.use(`${API_PREFIX}/${API_VERSION}`, authRouter);
app.use(`${API_PREFIX}/${API_VERSION}`, productRouter)

app.listen(PORT, () => {
    console.log(`Server has started on the PORT: ${PORT}`);
})