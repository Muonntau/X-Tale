/// <reference types="vite/client" />

declare module 'topojson-client' {
  export function feature(
    topology: unknown,
    object: unknown,
  ): {
    type: string;
    geometry?: { type: string; coordinates: unknown } | null;
    features?: Array<{
      type: string;
      id?: string | number;
      geometry: { type: string; coordinates: unknown } | null;
    }>;
  };
}
