import { demoCarrier } from "./demo";
import { easypostCarrier } from "./easypost";
import type { CarrierAdapter } from "./types";

export const carriers: CarrierAdapter[] = [easypostCarrier, demoCarrier];

export function getCarrier(key: string): CarrierAdapter {
  const found = carriers.find((c) => c.key === key);
  if (!found) throw new Error(`Unknown carrier provider: ${key}`);
  return found;
}
