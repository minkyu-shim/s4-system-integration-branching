const path = require("path");
const dotenv = require("dotenv");

const envName = (process.env.NODE_ENV || "dev").toLowerCase();

const envFileByName = {
  dev: ".env.dev",
  release: ".env.release",
  prod: ".env.prod",
};

const selectedEnv = envFileByName[envName] ? envName : "dev";
const envFilePath = path.resolve(process.cwd(), envFileByName[selectedEnv]);

dotenv.config({ path: envFilePath });

module.exports = {
  nodeEnv: selectedEnv,
  port: Number(process.env.PORT || 3000),
  dbHost: process.env.DB_HOST || "localhost",
  dbPort: Number(process.env.DB_PORT || 5432),
  dbUser: process.env.DB_USER || "postgres",
  dbPassword: process.env.DB_PASSWORD || "",
  dbName: process.env.DB_NAME || "app_dev",
};
