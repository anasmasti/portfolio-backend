const mongoose = require("mongoose");

let connection;

// One shared connection, reused across warm function calls and retried after a failure.
module.exports = function connect() {
  connection ??= mongoose
    .connect(process.env.DB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    })
    .catch((error) => {
      connection = undefined;
      console.log("Could not connect to MongoDB", error.name);
      throw error;
    });
  return connection;
};
