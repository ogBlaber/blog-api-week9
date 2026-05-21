require ('dotenv').config();

const express = require ('express');
const cors = require ('cors');
const PORT = process.env.PORT;
const app = express();

const connectDB = require ('./database/connectDB');
const RequestLogger = require ('./middlewares/logger')
const errorhandler = require ('./middlewares/errorHandler')
const ArticleRoutes = require ('./routes/article.routes')

connectDB();

app.use(express.json());
app.use(cors('*'));
app.use(ArticleRoutes);
app.use(RequestLogger);
app.use(errorhandler);

app.listen(PORT, () => {
    console.log (`Server is listening on Port ${PORT}`);
});
