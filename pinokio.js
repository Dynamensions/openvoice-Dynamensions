module.exports = {
  id: "openvoice-dynamensions",
  name: "OpenVoice (Dynamensions)",
  version: "1.0.0",
  description: "OpenVoice voice cloning UI with WhisperX, MeloTTS, ToneColorConverter, and faster-whisper.",
  author: "Dynamensions",
  repository: "https://github.com/yourname/openvoice2-pinokio",
  homepage: "https://github.com/yourname/openvoice2-pinokio",
  scripts: {
    install: "install.js",
    start: "start.js",
    reset: "reset.js",
    update: "update.js",
    torch: "torch.js"
  },
  ui: {
    url: "http://127.0.0.1:7860"
  },
  tags: ["audio", "voice", "tts", "whisper", "cloning", "gradio"]
};
