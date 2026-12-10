import { csvChannel } from "./csv";
import { demoChannel } from "./demo";
import type { ChannelAdapter } from "./types";

export const channels: ChannelAdapter[] = [csvChannel, demoChannel];

export function getChannel(key: string): ChannelAdapter {
  const found = channels.find((c) => c.key === key);
  if (!found) throw new Error(`Unknown channel: ${key}`);
  return found;
}
