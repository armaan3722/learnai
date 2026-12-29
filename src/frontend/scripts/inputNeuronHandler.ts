// Import types
import type { ComputedNeuron, InputNeuron } from "../types/neuralNetwork.ts";

// Get fill based on neuron input
export function inputRectFill(neuron: ComputedNeuron) {
  switch (neuron.type) {
    case "input":
      if (neuron.inputStyle === "binary") {
        if (neuron.value === 1) {
          return "#00FF00"
        } else {
          return '#000000'
        }
      }
  }
}

// Get outline based on neuron input
export function inputRectStroke(neuron: ComputedNeuron) {
  switch (neuron.type) {
    case "input":
      if (neuron.inputStyle === "binary") {
        if (neuron.value === 1) {
          return "none"
        } else {
          return '#00FF00'
        }
      }
  }
}

// Handle input neuron clicks
export function inputNeuronOnClick(neuron: InputNeuron) {
  switch (neuron.inputStyle) {
    case "binary":
      neuron.value = neuron.value === 1 ? 0 : 1
  }
}