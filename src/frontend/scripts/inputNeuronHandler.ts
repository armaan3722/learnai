// Import types
import type { InputNeuron } from "../types/neuralNetwork.ts";

// Get fill based on neuron input
export function inputRectFill(neuron: InputNeuron) {
  if (neuron.inputStyle === "binary") {
    if (neuron.value === 1) {
      return "#00FF00";
    } else {
      return "#000000";
    }
  } else if (neuron.inputStyle === "categorical") {
    return neuron.categories[neuron.value]?.colour ?? "#000000";
  }
}

// Get outline based on neuron input
export function inputRectStroke(neuron: InputNeuron) {
  if (neuron.inputStyle === "binary") {
    if (neuron.value === 1) {
      return "none";
    } else {
      return "#00FF00";
    }
  }
}

// Get text based on neuron input
export function inputTextValue(neuron: InputNeuron) {
  if (neuron.inputStyle === "binary") {
    if (neuron.value === 1) {
      return "On";
    } else {
      return "Off";
    }
  } else if (neuron.inputStyle === "categorical") {
    return neuron.categories[neuron.value]?.name;
  }
}

// Handle input neuron clicks
export function inputNeuronOnClick(neuron: InputNeuron) {
  switch (neuron.inputStyle) {
    case "binary":
      neuron.value = neuron.value === 1 ? 0 : 1;
      break;

    case "categorical":
      if (neuron.numberOfCategories === 2) {
        if (neuron.value != 1) {
          neuron.value++;
        } else {
          neuron.value = 0;
        }
      } else if (neuron.numberOfCategories === 3) {
        if (neuron.value != 2) {
          neuron.value++;
        } else {
          neuron.value = 0;
        }
      } else if (neuron.numberOfCategories === 4) {
        if (neuron.value != 3) {
          neuron.value++;
        } else {
          neuron.value = 0;
        }
      }
      break;
  }
}
