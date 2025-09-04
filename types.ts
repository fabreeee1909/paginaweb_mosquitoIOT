
export interface Detections {
  mosca: number;
  anopheles: number;
  aedes: number;
}

export interface Reading {
  id: string;
  temperatura_c: number;
  humedad: number;
  detecciones: Detections;
  timestamp: number; // Unix timestamp in seconds
}
