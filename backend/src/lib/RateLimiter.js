import { rateLimit } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import Redis from 'ioredis';

import redisConfig from '../config/redis';

const redis = new Redis(redisConfig);

export default ({ prefix, limit, ...options }) =>
  rateLimit({
    windowMs: 1000 * 60 * 15,
    limit,
    ...options,
    store: new RedisStore({
      prefix,
      sendCommand: (command, ...args) => redis.call(command, ...args),
    }),
  });
