import express, {type Express, type Request, type Response} from 'express';
import { errorHandler } from './middlewares/errorHandler.js';
import rootRouter from './routes/index.js';
import { PORT } from './config/index.js';

const app = express()

//const app:Express = express()
app.use(express.json()); //parser les requêtes JSON

// Routes
app.use('/api', rootRouter);

app.get('/', (req: Request, res:Response) => {
  res.send('working');
});

// Gestion des erreurs
app.use(errorHandler);

//const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('App Working!!!')
  console.log(`Server running on port ${PORT}`);
  console.log(` Serveur lancé sur http://localhost:${PORT}/api`);

});