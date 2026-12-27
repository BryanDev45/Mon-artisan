import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: 'mysql',
    logging: false,
    dialectOptions: {
      decimalNumbers: true,
      allowPublicKeyRetrieval: ['localhost', '127.0.0.1'].includes(process.env.DB_HOST),
    },
  },
);