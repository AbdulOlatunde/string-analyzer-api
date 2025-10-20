import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import stringRoutes from './routes/string.routes.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.use('/api/strings', stringRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the String Analyzer API');
});

export default app;
