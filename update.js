const path = require("path");

module.exports = async ({ run }) => {
  const appDir = path.join(__dirname, "app");
  await run("git", ["pull"], { cwd: appDir });
};
