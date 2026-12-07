const app = require("./src/app");

const PORT = process.env.PORT || 8080;

app.listen(PORT, () =>
  console.log(`Application listening on http://localhost:${PORT}`)
);
