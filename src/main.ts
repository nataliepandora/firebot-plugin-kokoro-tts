import firebot, { ButtonParameter, Plugin } from "@crowbartools/firebot-types";
import ttsEffect from "./tts-effect";

type Params = {
  message: string;
  kokoroUrl: string;
  voices: string[];
  refresh: ButtonParameter;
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
    website: "https://www.github.com/NataliePandora/firebot-kokoro-tts",
  },
  parametersSchema: [
    {
      name: "kokoroUrl",
      type: "string",
      default: "http://localhost:8880/",
      title: "Kokoro-FastAPI Server Address",
      description: "Hostname and port for the Kokoro-FastAPI server.",
    },
    {
      type: "button",
      name: "refresh",
      title: "refresh voices",
      backendEventName: "kokoro:refresh",
      buttonText: "Refresh Voices",
      buttonType: "primary",
    },
    {
      name: "voices",
      type: "multiselect",
      default: ["af_heart"],
      title: "Selected Voices",
      description: "Voices to combine for use by the TTS effect",
      secondaryDescription: "Select at least one voice to use",
      settings: {
        options: [{id: "af_heart", name: "af_heart"}],
      },
    },
  ],
  registers: {
    effects: [ttsEffect],
  },
  onLoad: (context) => {
    
  },
};

export default plugin;
