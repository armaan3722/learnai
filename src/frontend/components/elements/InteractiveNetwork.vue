<script setup lang="ts">
// Define network and constants for drawing dimensions
let neuralNetwork = [
  [{ type: "io" }, { type: "io" }],
  [{ type: "regular" }, { type: "regular" }, { type: "regular" }],
];
const HORIZONTAL_PADDING: number = 50;
const VERTICAL_PADDING: number = 50;
const NEURON_SIZE: number = 50;

// Get overall size for svg
const numberOfLayers: number = neuralNetwork.length;
const maxLayerSize: number = neuralNetwork.reduce(function (max: number, layer) {
  return Math.max(max, layer.length);
}, 0);

// Add x, y, and id to all neurons
for (const [i, layer] of neuralNetwork.entries()) {
  for (const [j, neuron] of layer.entries()) {
    neuron["id"] = `${i}:${j}`;
    neuron["x"] = (2 * i + 1) * HORIZONTAL_PADDING + NEURON_SIZE * (i + 0.5);
    neuron["y"] =
      (2 * j + 1) * VERTICAL_PADDING +
      NEURON_SIZE * (j + 0.5) +
      (VERTICAL_PADDING + NEURON_SIZE / 2) * (maxLayerSize - layer.length);
  }
}

function onClick(id: string) {
  console.log(id, "clicked")
}
</script>

<template>
  <svg
    :width="numberOfLayers * (HORIZONTAL_PADDING * 2 + NEURON_SIZE)"
    :height="maxLayerSize * (VERTICAL_PADDING * 2 + NEURON_SIZE)"
  >
    <template v-for="layer in neuralNetwork">
      <template v-for="neuron in layer">
        <circle
          v-if="neuron.type === 'regular'"
          @click="onClick(neuron.id)"
          :cx="neuron.x"
          :cy="neuron.y"
          :r="NEURON_SIZE / 2"
          fill="#FF0000"
        ></circle>
        <rect
          v-if="neuron.type === 'io'"
          @click="onClick(neuron.id)"
          :x="neuron.x - NEURON_SIZE / 2"
          :y="neuron.y - NEURON_SIZE / 2"
          :width="NEURON_SIZE"
          :height="NEURON_SIZE"
          fill="#00FF00"
        ></rect>
      </template>
    </template>
  </svg>
</template>
