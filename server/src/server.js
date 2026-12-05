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

const expressSession = require("express-session");
const MongoDBStore = require("connect-mongodb-session")(expressSession);
const { connectDatabase, getEnvironmentConfig } = require("./config/database");
const Service = require("./models/Service");
const starterServices = require("./data/services");

function createSessionStore(config) {
  return new Promise((resolve, reject) => {
    let store;
    let settled = false;

    try {
      store = new MongoDBStore(
        {
          uri: config.mongoUri,
          databaseName: config.databaseName,
          collection: "adminSessions",
          connectionOptions: { serverSelectionTimeoutMS: 5000 },
        },
        (error) => {
          if (settled) return;
          settled = true;
          if (error) return reject(error);
          return resolve(store);
        },
      );
      store.on("error", (error) => {
        console.error("MongoDB session store error:", error.message);
        if (!settled) {
          settled = true;
          store.client.close().then(
            () => reject(error),
            (closeError) => {
              console.error("Could not close the failed session-store connection:", closeError.message);
              reject(error);
            },
          );
        }
      });
    } catch (error) {
      reject(error);
    }
  });
}

async function startServer() {
  let sessionStore;
  try {
    const config = getEnvironmentConfig();
    await connectDatabase(config);

    if ((await Service.estimatedDocumentCount()) === 0) {
      await Service.insertMany(starterServices);
      console.log("Added starter rental services.");
    }

    sessionStore = await createSessionStore(config);
    const createApp = require("./app");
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
