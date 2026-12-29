import 'dotenv/config';
import express from 'express';
import path from 'path';
import { Youch } from 'youch';
import cors from 'cors';
import helmet from 'helmet';
import * as Sentry from '@sentry/node';

import sentryConfig from './config/sentry';
import rateLimiter from './lib/RateLimiter';

import AppError from './app/errors/AppError';

import routes from './routes';

import './database';

class App {
  constructor() {
    this.server = express();

    Sentry.init(sentryConfig);

    this.middlewares();
    this.routes();
    this.exceptionHandler();
  }

  middlewares() {
    // uploads are loaded by the web app from another origin
    this.server.use(
      helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } })
    );

    // não configurei o CORS porque não vai para produção
    this.server.use(cors());
    // this.server.use(cors({ origin: process.env.FROM_URL}));

    this.server.use(express.json());
    // Express 5 leaves req.body undefined when there is no body
    this.server.use((req, res, next) => {
      req.body = req.body || {};
      next();
    });

    this.server.use(
      '/files',
      express.static(path.resolve(__dirname, '..', 'tmp', 'uploads'))
    );

    if (process.env.NODE_ENV !== 'development') {
      this.server.use(rateLimiter({ prefix: 'rl:', limit: 100 }));
    }
  }

  routes() {
    this.server.use(routes);
    Sentry.setupExpressErrorHandler(this.server);
  }

  exceptionHandler() {
    this.server.use(async (err, req, res, next) => {
      if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: err.message });
      }

      if (process.env.NODE_ENV === 'development') {
        const errors = await new Youch().toJSON(err);

        return res.status(500).json(errors);
      }

      return res.status(500).json({ error: 'Internal server error' });
    });
  }
}

export default new App().server;
