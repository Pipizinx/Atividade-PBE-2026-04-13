import express from 'express';
import cors from 'cors';
import ProdutosRoutes from './routes/product.js';
import CategoriaRoutes from './routes/category.js';
import errorHandler from './middlewares/errorHandler.js'

const app = express();

app.use(cors());
app.use(express.json());

// http://localhost:3000/produtos
app.use("/produtos", ProdutosRoutes);
app.use("/categorias", CategoriaRoutes)

app.use(errorHandler);

export default app;
