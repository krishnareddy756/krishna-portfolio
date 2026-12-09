import { ASSETS } from "./assets";
import type { FolderCardItem, MemoryItem } from "../types/portfolio";

export const MEMORY_ITEMS: readonly MemoryItem[] = [
  {
    id: "mem-1",
    caption: "graduation day",
    image: ASSETS.photos.graduationDay,
    audio: ASSETS.music.nightchanges,
    px: 22,
    py: 42,
    width: 165,
    height: 220,
  },
  {
    id: "mem-2",
    caption: "divine",
    image: ASSETS.photos.divine,
    audio: ASSETS.music.raghunath,
    px: 78,
    py: 42,
    width: 195,
    height: 240,
  },
];

export const FOLDER_CARDS: readonly FolderCardItem[] = [
  {
    id: 1,
    image: ASSETS.photos.graduationDay,
    title: "graduation day",
    date: "2026",
  },
  {
    id: 2,
    image: ASSETS.photos.divine,
    title: "divine",
    date: "DEC 24",
  },
];
