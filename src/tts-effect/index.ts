import firebot, { EffectType } from "@crowbartools/firebot-types";
import optionsTemplate from "./template.html";

type EffectModel = {
  message: string;
};

const exampleEffect: EffectType<EffectModel> = {
  definition: {
    id: "starter-plugin:example-effect",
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
    return true;
  },
};

export default exampleEffect;

