import firebot, { Plugin } from "@crowbartools/firebot-types";
import ttsEffect from "./tts-effect";

type Params = {
  kokoroUrl: string;
};

const plugin: Plugin<Params> = {
  manifest: {
    name: "Kokoro-FastAPI TTS",
    description: "A plugin to use a local Kokoro-FastAPI TTS server",
    icon: {
      type: "font-awesome",
      name: "fa-flask",
      color: "#a106de",
    },
    version: "0.0.1",
    author: "NataliePandora",
    website: "https://www.github.com/NataliePandora/firebot-plugin-kokoro-tts",
  },
  parametersSchema: [
    {
      name: "kokoroUrl",
      type: "string",
      default: "http://localhost:8880/",
      title: "Kokoro-FastAPI Server Address",
      description: "Hostname and port for the Kokoro-FastAPI server.",
    },
  ],
  registers: {
    effects: [ttsEffect],
  },
  onLoad: (context) => {
  },
  onParameterUpdate: (context) => {
  },
};

export default plugin;
