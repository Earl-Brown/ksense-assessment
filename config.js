import {config} from 'dotenv';
config();

export default {
  API_KEY: process.env.API_KEY,
  API_URL: process.env.API_URL,
};
