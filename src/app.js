import express from 'express';
import morgan from 'morgan';

//Router
import routes from './routes/carros.routes.js';



//Aplicaicon ccreada
const app = express();

//Confiuguraciones
app.set('port', process.env.PORT || 3000);

//Middlewares
app.use(morgan("dev"));
//midelware que permite entender json
app.use(express.json());

//Routes
app.use(routes);
export default app;