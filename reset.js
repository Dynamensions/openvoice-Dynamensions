const fs = require("fs");
const path = require("path");

module.exports = async () => {
  const appDir = path.join(__dirname, "app");
  const envPath = path.join(appDir, "env");

  if (fs.existsSync(envPath)) {
    fs.rmSync(envPath, { recursive: true, force: true });
  }
};
