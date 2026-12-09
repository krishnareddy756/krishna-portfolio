import { ASSETS } from "./assets";
import type { ExperimentItem } from "../types/portfolio";

export const EXPERIMENTS: readonly ExperimentItem[] = [
  {
    title: "Memory Box",
    description: "Memories, photos and sounds on a string",
    category: "interactive",
    image: ASSETS.experiments.memoryBox,
    href: "/experiments/memory-box",
  },
  {
    title: "Vending Machine",
    description: "A vending machine that dispenses items",
    category: "interactive",
    image: ASSETS.experiments.vendingMachine,
    href: "/experiments/vending-machine",
  },
  {
    title: "404",
    description: "A page that is not found",
    category: "physics",
    image: ASSETS.experiments.notFound404,
    href: "/experiments/404",
  },
];
