module.exports = {
  id: "openvoice2",
  name: "OpenVoice2",
  version: "1.0.0",
  description: "OpenVoice2 voice cloning UI with WhisperX, MeloTTS, ToneColorConverter, and faster-whisper.",
  author: "Ryan",
  repository: "https://github.com/yourname/openvoice2-pinokio",
  homepage: "https://github.com/yourname/openvoice2-pinokio",

  scripts: {
    install: "install.js",
    reset: "reset.js",
    update: "update.js",
    torch: "torch.js",

    // REQUIRED FOR PINOKIO V3
    start: "start_en.js",

    // OPTIONAL VARIANTS
    start_en: "start_en.js",
    start_jp: "start_jp.js",
    start_cpu: "start_cpu.js",
    start_gpu: "start_gpu.js",
    start_nowx: "start_nowx.js",
    start_debug: "start_debug.js"
  },

  ui: {
    url: "http://127.0.0.1:7860"
  },

  tags: ["audio", "voice", "tts", "whisper", "cloning", "gradio"]
};
