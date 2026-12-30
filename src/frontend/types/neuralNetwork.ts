// Basic types
export type NeuronType = "input" | "regular" | "output";
export type InputStyle = "binary" | "categorical";

export interface BaseNeuron {
  id?: string;
  x?: number;
  y?: number;
}

export type NeuronColour = "red" | "orange" | "yellow" | "green" | "blue" | "purple";

// Input types
export interface BinaryInputNeuron extends BaseNeuron {
  type: "input";
  inputStyle: "binary";
  value: 0 | 1;
}

export interface CategoricalEntry {
  name: string;
  colour: NeuronColour;
}

export interface TwoOptionCategoricalInputNeuron extends BaseNeuron {
  type: "input";
  inputStyle: "categorical";
  value: 0 | 1;
  numberOfCategories: 2;
  categories: [CategoricalEntry, CategoricalEntry];
}

export interface ThreeOptionCategoricalInputNeuron extends BaseNeuron {
  type: "input";
  inputStyle: "categorical";
  value: 0 | 1 | 2;
  numberOfCategories: 3;
  categories: [CategoricalEntry, CategoricalEntry, CategoricalEntry];
}

export interface FourOptionCategoricalInputNeuron extends BaseNeuron {
  type: "input";
  inputStyle: "categorical";
  value: 0 | 1 | 2 | 3;
  numberOfCategories: 4;
  categories: [CategoricalEntry, CategoricalEntry, CategoricalEntry, CategoricalEntry];
}

export type CategoricalInputNeuron =
  | TwoOptionCategoricalInputNeuron
  | ThreeOptionCategoricalInputNeuron
  | FourOptionCategoricalInputNeuron;

export interface ContinuousInputNeuron extends BaseNeuron {
  type: "input";
  inputStyle: "continuous";
  value: number
  minValue: number
  maxValue: number
  scrollDistanceMultiplier: number
}

export type InputNeuron = BinaryInputNeuron | CategoricalInputNeuron | ContinuousInputNeuron;

// Regular types
export interface RegularNeuron extends BaseNeuron {
  type: "regular";
}

// Output types
export interface OutputNeuron extends BaseNeuron {
  type: "output";
}

// Final neuron type
export type RawNeuron = InputNeuron | RegularNeuron | OutputNeuron;

export type ComputedNeuron = RawNeuron & {
  id: string;
  x: number;
  y: number;
};
