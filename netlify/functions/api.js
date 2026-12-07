const serverless = require("serverless-http");
const app = require("../../src/app");

const handle = serverless(app, { binary: ["application/pdf"] });

exports.handler = (event, context) => {
  // Keep the database connection open between calls.
  context.callbackWaitsForEmptyEventLoop = false;
  return handle(event, context);
};
