import express, {Express} from "express";
import productRouter from "./api/v1/routes/productRoutes";
import morgan from "morgan";

const app: Express = express();

app.use(express.json());

app.use(morgan("combined"));

app.use("/api/v1/", productRouter);

export default app;
