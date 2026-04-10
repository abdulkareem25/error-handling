import dotenv from 'dotenv';

const envFile = `.env.${process.env.NODE_ENV}`;

export default dotenv.config({ path: envFile });