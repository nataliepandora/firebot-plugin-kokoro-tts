import firebot, { EffectScope, EffectType, FirebotAudioDevice } from "@crowbartools/firebot-types";
import optionsTemplate from "./template.html";

type EffectModel = {
  text: string;
  voice: string;
  volume: number;
  audioOutputDevice: FirebotAudioDevice;
  waitForSound: boolean;
};

const playTts: EffectType<EffectModel> = {
  definition: {
    id: "kokoro:tts",
    name: "Text-To-Speech (Kokoro-FastAPI)",
    description: "Have Firebot read a message aloud using Kokoro-FastAPI",
    icon: "fad fa-microphone-alt",
    categories: ["integrations"],
  },
  optionsTemplate,
  optionsController: ($scope, $http, pluginsServices, logger) => {
    if ($scope.effect.text == null) {
      $scope.effect.text = "Hello from the example effect!";
    }

    if ($scope.effect.volume == null) {
      $scope.effect.volume = 5;
    }

    $scope.isFetchingVoices = true;
    $scope.fetchError = false;
    $scope.validVoices = [];

    logger.info("fetching voices");

    

    const result = {
      error: false,
      voices: [] as string[],
    };
    const url = firebot.parameters.getAll().kokoroUrl as string;
    if (url) {
      const endpoint = `${url.replace(/\/+$/, "")}/v1/audio/voices`;
      const response = await fetch(endpoint);
      if (!response.ok) {
        result.error = true;
      } else {
        const body = await response.json()
        firebot.logger.info(JSON.stringify(body));
        if (!Array.isArray(body.voices)) throw new Error("Expected an array of voices");
        for (const voice of body.voices) {
          result.voices.push(voice.name);
        }
      }
    }
    $scope.isFetchingVoices = false;
  },
  optionsValidator: (effect) => {
    const errors: string[] = [];
    if (!effect.text) {
      errors.push("Please enter a message to read aloud.");
    }
    if (!effect.voice) {
      errors.push("Please select a valid voice.");
    }
    return errors;
  },
  onTriggerEvent: async (event) => {
    const { text } = event.effect;
    firebot.logger.info(`[Example Effect] ${text}`);
    const params = firebot.parameters.getAll();
    const baseUrl = params.kokoroUrl as string;
    const response = await fetch(`${baseUrl.replace(/\/+$/, "")}/v1/audio/speech`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "input": text,
        "voice": event.effect.voice,
      }),
    });
    if (!response.ok) throw new Error(`Kokoro request failed: ${response.status} ${await response.text()}`);
    const audio = Buffer.from(await response.arrayBuffer());
    const mimeType = response.headers.get("content-type") || "audio/mpeg";
    const dataUrl = `data:${mimeType};base64,${audio.toString("base64")}`;
    firebot.frontendCommunicator.send("playsound", {
      isUrl: true,
      url: dataUrl,
      volume: event.effect.volume,
    });
    return true;
  },
};

export default playTts;

