const path = require("node:path");
const express = require("express");

require("dotenv").config({
  path: path.resolve(__dirname, "..", ".env"),
});

if (!["development", "staging", "production"].includes(process.env.NODE_ENV)) {
  process.env.NODE_ENV = process.env.VERCEL_ENV === "development"
    ? "development"
    : "production";
}

const { connectDatabase, getEnvironmentConfig } = require("./config/database");
const createSessionStore = require("./config/sessionStore");
const Service = require("./models/Service");
const starterServices = require("./data/services");
const createApp = require("./createApp");

const config = getEnvironmentConfig();
const { store: sessionStore, ready: sessionStoreReady } = createSessionStore(config);
let initialization;

function initialize() {
  if (!initialization) {
    initialization = Promise.all([
      connectDatabase(config),
      sessionStoreReady,
    ])
      .then(async () => {
        if ((await Service.estimatedDocumentCount()) === 0) {
          await Service.insertMany(starterServices);
          console.log("Added starter rental services.");
        }
      })
      .catch((error) => {
        initialization = undefined;
        throw error;
      });
  }

  return initialization;
}

const app = express();
createApp({ sessionStore, initialize, app });

module.exports = app;
