const path = require("path");

module.exports = async ({ run }) => {
  const appDir = path.join(__dirname, "app");
  const py = "python";

  // Create venv
  await run(py, ["-m", "venv", "env"], { cwd: appDir });

  const pip = path.join("env", "Scripts", "pip.exe");

  // Upgrade pip
  await run(pip, ["install", "--upgrade", "pip"], { cwd: appDir });

  // Core web stack
  await run(pip, ["install", "fastapi==0.106.0", "uvicorn==0.49.0"], { cwd: appDir });
  await run(pip, ["install", "gradio==3.41.2", "starlette==0.27.0", "jinja2==3.1.2"], { cwd: appDir });

  // Core libs
  await run(pip, ["install", "numpy==1.26.4", "rich==13.8.0", "pydub==0.25.1"], { cwd: appDir });

  // HF + transformers
  await run(pip, ["install", "huggingface-hub==0.21.4", "transformers==4.27.4"], { cwd: appDir });

  // Torch (CUDA 12.1; adjust if needed)
  await run(pip, ["install", "torch", "torchaudio", "--index-url", "https://download.pytorch.org/whl/cu121"], { cwd: appDir });

  // TTS stack
  await run(pip, ["install", "melo-tts", "wavmark"], { cwd: appDir });

  // WhisperX (no deps)
  await run(pip, ["install", "--no-deps", "git+https://github.com/m-bain/whisperX.git"], { cwd: appDir });

  // Audio utils
  await run(pip, ["install", "soundfile"], { cwd: appDir });
};
