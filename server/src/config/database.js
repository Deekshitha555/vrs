const mongoose = require("mongoose");

const environments = {
  development: {
    mongoUri: "MONGO_DEV_DB_URL",
    databaseName: "MONGO_DEV_DB_NAME",
    port: "DEV_PORT",
  },
  staging: {
    mongoUri: "MONGO_STAGING_DB_URL",
    databaseName: "MONGO_STAGING_DB_NAME",
    port: "STAGING_PORT",
  },
  production: {
    mongoUri: "MONGO_PROD_DB_URL",
    databaseName: "MONGO_PROD_DB_NAME",
    port: "PROD_PORT",
  },
};

function getEnvironmentConfig(environment = process.env.NODE_ENV || "development") {
  const variables = environments[environment];
  if (!variables) {
    throw new Error(`Unsupported NODE_ENV "${environment}". Use development, staging, or production.`);
  }

  const mongoUri = process.env[variables.mongoUri];
  const databaseName = process.env[variables.databaseName];
  const port = Number(process.env[variables.port] || 5000);

  if (!mongoUri) {
    throw new Error(
      `${variables.mongoUri} is required for ${environment}. Set it in server/.env (copy server/.env.example first).`,
    );
  }
  if (!databaseName) {
    throw new Error(`${variables.databaseName} is required for ${environment}.`);
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`${variables.port} must be a valid TCP port.`);
  }

  return { environment, mongoUri, databaseName, port };
}

async function connectDatabase(config) {
  mongoose.connection.on("error", (error) => {
    console.error("MongoDB connection error:", error.message);
  });
  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected.");
  });

  await mongoose.connect(config.mongoUri, {
    dbName: config.databaseName,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });
  console.log(`Connected to MongoDB (${config.environment}).`);
}

module.exports = { connectDatabase, getEnvironmentConfig };
