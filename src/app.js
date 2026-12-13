import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import { route } from './route/route.js';


const app = express();

export function startServer() {
  app.use(cors());
  app.use(morgan('dev'));
  app.use(helmet());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use('/api', route);
  return app;
}