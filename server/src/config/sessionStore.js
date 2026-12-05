const expressSession = require("express-session");
const MongoDBStore = require("connect-mongodb-session")(expressSession);

function createSessionStore(config) {
  let resolveReady;
  let rejectReady;
  let settled = false;
  const ready = new Promise((resolve, reject) => {
    resolveReady = resolve;
    rejectReady = reject;
  });

  const store = new MongoDBStore(
    {
      uri: config.mongoUri,
      databaseName: config.databaseName,
      collection: "adminSessions",
      connectionOptions: { serverSelectionTimeoutMS: 5000 },
    },
    (error) => {
      if (settled) return;
      settled = true;
      if (error) return rejectReady(error);
      return resolveReady();
    },
  );

  store.on("error", (error) => {
    console.error("MongoDB session store error:", error.message);
    if (!settled) {
      settled = true;
      store.client.close().then(
        () => rejectReady(error),
        (closeError) => {
          console.error("Could not close the failed session-store connection:", closeError.message);
          rejectReady(error);
        },
      );
    }
  });

  return { store, ready };
}

module.exports = createSessionStore;
