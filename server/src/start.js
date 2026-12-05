const path = require("node:path");

require("dotenv").config({
  path: path.resolve(__dirname, "..", ".env"),
});

const requestedEnvironment = process.argv[2];
if (requestedEnvironment) {
  process.env.NODE_ENV = requestedEnvironment;
} else if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = "development";
}

const { connectDatabase, getEnvironmentConfig } = require("./config/database");
const createSessionStore = require("./config/sessionStore");
const Service = require("./models/Service");
const starterServices = require("./data/services");

async function startServer() {
  let sessionStore;
  try {
    const config = getEnvironmentConfig();
    await connectDatabase(config);

    if ((await Service.estimatedDocumentCount()) === 0) {
      await Service.insertMany(starterServices);
      console.log("Added starter rental services.");
    }

    const sessionStoreConnection = createSessionStore(config);
    sessionStore = sessionStoreConnection.store;
    await sessionStoreConnection.ready;

    const createApp = require("./createApp");
    const app = createApp({ sessionStore });
    const server = app.listen(config.port, () => {
      console.log(
        `VRS ${config.environment} server listening on http://localhost:${config.port}`,
      );
    });

    async function shutdown(signal) {
      console.log(`${signal} received. Closing VRS server.`);
      server.close(async () => {
        await sessionStore.client.close();
        await require("mongoose").connection.close();
        process.exit(0);
      });
    }

    process.once("SIGINT", () => shutdown("SIGINT"));
    process.once("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    if (sessionStore) await sessionStore.client.close();
    console.error("Could not start the API:", error.message);
    process.exitCode = 1;
  }
}

startServer();
