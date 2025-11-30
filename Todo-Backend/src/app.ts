import express from 'express';
import cors from 'cors';
import todoRoutes from './routes/todoRoutes';

const app = express();
const corsOptions = {
  origin: 'http://localhost:5173',  
  credentials: true,               
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/todos', todoRoutes);

export default app;
