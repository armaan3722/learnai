<script setup lang="ts">
// Import statements
import { ref } from "vue";
import type { RawNeuron, ComputedNeuron } from "../../types/neuralNetwork.ts";
import {
  inputRectFill,
  inputRectStroke,
  inputNeuronOnClick,
  inputTextValue,
  inputRectGradientFill, inputNeuronOnScroll,
} from "../../scripts/inputNeuronHandler.ts";

// Define raw neural network
let rawNeuralNetwork = ref<RawNeuron[][]>([
  [
    {
      type: "input",
      inputStyle: "continuous",
      value: 0,
      minValue: -10,
      maxValue: 10,
      scrollDistanceMultiplier: 0.01,
    },
    { type: "input", inputStyle: "binary", value: 1 },
  ],
  [{ type: "regular" }, { type: "regular" }, { type: "regular" }],
]);

// Drawing constants
const HORIZONTAL_PADDING: number = 50;
const VERTICAL_PADDING: number = 50;
const NEURON_SIZE: number = 50;

// Get overall size for svg
const numberOfLayers: number = rawNeuralNetwork.value.length;
const maxLayerSize: number = rawNeuralNetwork.value.reduce(function (max: number, layer) {
  return Math.max(max, layer.length);
}, 0);

// Compute id, x, and y for all neurons
function computeNeuralNetwork(network: RawNeuron[][]): ComputedNeuron[][] {
  return network.map(function (layer, i) {
    return layer.map(function (neuron, j) {
      return {
        ...neuron,
        id: `${i}:${j}`,
        x: (2 * i + 1) * HORIZONTAL_PADDING + NEURON_SIZE * (i + 0.5),
        y:
          (2 * j + 1) * VERTICAL_PADDING +
          NEURON_SIZE * (j + 0.5) +
          (VERTICAL_PADDING + NEURON_SIZE / 2) * (maxLayerSize - layer.length),
      };
    });
  });
}

const neuralNetwork = ref<ComputedNeuron[][]>(computeNeuralNetwork(rawNeuralNetwork.value));

// Function to run on clicks
function onClick(neuron: ComputedNeuron) {
  // Get layer and neuron number
  // const layer = parseInt(id.split(":")[0]);
  // const neuronNumber = parseInt(id.split(":")[1]);
  // const neuron = neuralNetwork.value[layer][neuronNumber];

  // Check neuron input type
  if (neuron.type === "input") {
    inputNeuronOnClick(neuron);
  }
}

// Function to run on scroll events
function onScroll(event: WheelEvent, neuron: ComputedNeuron) {
  if (neuron.type === 'input' && neuron.inputStyle === "continuous") {
    inputNeuronOnScroll(event, neuron)
  } else {
    return
  }
}

// Find rect fill colour
function rectFill(neuron: ComputedNeuron) {
  switch (neuron.type) {
    case "input":
      return inputRectFill(neuron);
  }
}

// Find rect outline colour
function rectStroke(neuron: ComputedNeuron) {
  switch (neuron.type) {
    case "input":
      return inputRectStroke(neuron);
  }
}

// Get text for under neurons
function getText(neuron: ComputedNeuron) {
  switch (neuron.type) {
    case "input":
      return inputTextValue(neuron);
  }
}
</script>

<template>
  <svg
    :width="numberOfLayers * (HORIZONTAL_PADDING * 2 + NEURON_SIZE)"
    :height="maxLayerSize * (VERTICAL_PADDING * 2 + NEURON_SIZE)"
  >
    <template v-for="layer in neuralNetwork">
      <template v-for="neuron in layer">
        <linearGradient v-if="neuron.type === 'input' && neuron.inputStyle === 'continuous'" :key="`${neuron.id}_grad`" :id="`${neuron.id}_grad`" x1="0%" x2="0%" y1="100%" y2="0%">
          <stop :offset="`${inputRectGradientFill(neuron)}%`" stop-color="#00FF00" />
          <stop :offset="`${inputRectGradientFill(neuron)}%`" stop-color="#000000" />
        </linearGradient>

        <circle
          v-if="neuron.type === 'regular'"
          @click="onClick(neuron)"
          :cx="neuron.x"
          :cy="neuron.y"
          :r="NEURON_SIZE / 2"
          fill="#FF0000"
        ></circle>

        <rect
          v-if="neuron.type === 'input' || neuron.type === 'output'"
          @click="onClick(neuron)"
          @wheel="onScroll($event, neuron)"
          :x="neuron.x - NEURON_SIZE / 2"
          :y="neuron.y - NEURON_SIZE / 2"
          :width="NEURON_SIZE"
          :height="NEURON_SIZE"
          :fill="rectFill(neuron)"
          :stroke="rectStroke(neuron)"
        ></rect>

        <text
          :x="neuron.x"
          :y="neuron.y + NEURON_SIZE / 2 + 15"
          fill="white"
          text-anchor="middle"
          font-size="14"
        >
          {{ getText(neuron) }}
        </text>
      </template>
    </template>
  </svg>
</template>
