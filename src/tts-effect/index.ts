import firebot, { EffectType } from "@crowbartools/firebot-types";
import optionsTemplate from "./template.html";

type EffectModel = {
  message: string;
};

const exampleEffect: EffectType<EffectModel> = {
  definition: {
    id: "kokoro:tts-event",
    name: "Kokoro-FastAPI TTS",
    description: "Read a message aloud using Kokoro-FastAPI",
    icon: "fad fa-flask",
    categories: ["scripting"],
  },
  optionsTemplate,
  optionsController: ($scope) => {
    if ($scope.effect.message == null) {
      $scope.effect.message = "Hello from the example effect!";
    }
  },
  optionsValidator: (effect) => {
    const errors: string[] = [];
    if (!effect.message) {
      errors.push("Please enter a message to read aloud.");
    }
    return errors;
  },
  onTriggerEvent: async (event) => {
    const { message } = event.effect;
    firebot.logger.info(`[Example Effect] ${message}`);
    const params = firebot.parameters.getAll();
    const baseUrl = params.kokoroUrl as string;
    const url = `${baseUrl.replace(/\/+$/, "")}/v1/audio/speech`
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "input": message,
        "voice": "af_heart",
      }),
    });
    if (!response.ok) throw new Error(`Kokoro request failed: ${response.status} ${await response.text()}`);
    const audio = Buffer.from(await response.arrayBuffer());
    const mimeType = response.headers.get("content-type") || "audio/mpeg";
    const dataUrl = `data:${mimeType};base64,${audio.toString("base64")}`;
    firebot.frontendCommunicator.send("playsound", {
      isUrl: true,
      url: dataUrl,
      volume: 5,
    });
    return true;
  },
};

export default exampleEffect;

