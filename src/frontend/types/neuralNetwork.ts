// Basic types
export type NeuronType = 'input' | 'regular' | 'output'
export type InputStyle = 'binary'

export interface BaseNeuron {
  id?: string
  x?: number
  y?: number
}

// Input types
export interface BinaryInputNeuron extends BaseNeuron {
  type: 'input'
  inputStyle: InputStyle
  value: 0 | 1
}

export type InputNeuron = BinaryInputNeuron

// Regular types
export interface RegularNeuron extends BaseNeuron {
  type: 'regular'
}

// Output types
export interface OutputNeuron extends BaseNeuron {
  type: 'output'
}

// Final neuron type
export type RawNeuron = InputNeuron | RegularNeuron | OutputNeuron

export type ComputedNeuron = RawNeuron & {
  id: string
  x: number
  y: number
}