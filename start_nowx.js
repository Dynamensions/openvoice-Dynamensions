const path = require("path");

module.exports = async ({ run }) => {
  const appDir = path.join(__dirname, "app");
  const py = path.join("env", "Scripts", "python.exe");

  await run(py, ["app.py", "EN", "--no-whisperx"], { cwd: appDir });
};
