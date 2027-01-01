import type { MemoryPhoto, MonthMemory } from "../types";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const seasons = [
  "winter",
  "blush",
  "floral",
  "blossoms",
  "sunshine",
  "rain",
  "monsoon",
  "sunflower",
  "autumn",
  "candlelight",
  "golden",
  "festive",
] as const;

const memoryAsset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const photosByMonth: Record<(typeof monthNames)[number], MemoryPhoto[]> = {
  January: [
    {
      id: "january-1798791691688",
      src: memoryAsset("/memories/january/1798791691688.jpg"),
      alt: "A January memory photo",
    },
    {
      id: "january-1798791691697",
      src: memoryAsset("/memories/january/1798791691697.jpg"),
      alt: "Another January memory photo",
    },
    {
      id: "january-1798791691707",
      src: memoryAsset("/memories/january/1798791691707.jpg"),
      alt: "A January memory photo",
    },
    {
      id: "january-1798791691719",
      src: memoryAsset("/memories/january/1798791691719.webp"),
      alt: "A January memory photo",
    },
  ],
  February: [
    {
      id: "february-20260203-083559",
      src: memoryAsset("/memories/february/IMG_20260203_083559.jpg"),
      alt: "A memory from February 3, 2026",
      caption: "February 3, 2026",
      date: "February 3, 2026",
    },
    {
      id: "february-20260204-230605-034",
      src: memoryAsset("/memories/february/IMG_20260204_230605_034.jpg"),
      alt: "A memory from February 4, 2026",
      caption: "February 4, 2026",
      date: "February 4, 2026",
    },
    {
      id: "february-20260210-234259-7",
      src: memoryAsset("/memories/february/IMG_20260210_234259 (7).jpg"),
      alt: "A memory from February 10, 2026",
      caption: "February 10, 2026",
      date: "February 10, 2026",
    },
    {
      id: "february-20260215-153234-326",
      src: memoryAsset("/memories/february/IMG_20260215_153234_326.jpg"),
      alt: "A memory from February 15, 2026",
      caption: "February 15, 2026",
      date: "February 15, 2026",
    },
    {
      id: "february-20260216-233246-335",
      src: memoryAsset("/memories/february/IMG_20260216_233246_335.jpg"),
      alt: "A memory from February 16, 2026",
      caption: "February 16, 2026",
      date: "February 16, 2026",
    },
  ],
  March: [
    {
      id: "march-20260304-083300",
      src: memoryAsset("/memories/march/IMG_20260304_083300.jpg"),
      alt: "A memory from March 4, 2026",
      caption: "March 4, 2026",
      date: "March 4, 2026",
    },
    {
      id: "march-20260305-083048",
      src: memoryAsset("/memories/march/IMG_20260305_083048.jpg"),
      alt: "A memory from March 5, 2026",
      caption: "March 5, 2026",
      date: "March 5, 2026",
    },
    {
      id: "march-20260317-181321",
      src: memoryAsset("/memories/march/IMG_20260317_181321.jpg"),
      alt: "A memory from March 17, 2026",
      caption: "March 17, 2026",
      date: "March 17, 2026",
    },
  ],
  April: [
    {
      id: "april-20260411-114641",
      src: memoryAsset("/memories/april/IMG_20260411_114641.jpg"),
      alt: "A memory from April 11, 2026",
      caption: "April 11, 2026",
      date: "April 11, 2026",
    },
    {
      id: "april-20260416-065420-773",
      src: memoryAsset("/memories/april/IMG_20260416_065420_773.jpg"),
      alt: "A memory from April 16, 2026",
      caption: "April 16, 2026",
      date: "April 16, 2026",
    },
  ],
  May: [
    {
      id: "may-20260515-002748-533",
      src: memoryAsset("/memories/may/IMG_20260515_002748_533.jpg"),
      alt: "A memory from May 15, 2026",
      caption: "May 15, 2026",
      date: "May 15, 2026",
    },
  ],
  June: [
    {
      id: "june-20260613-194604-939",
      src: memoryAsset("/memories/june/IMG_20260613_194604_939.jpg"),
      alt: "A memory from June 13, 2026",
      caption: "June 13, 2026",
      date: "June 13, 2026",
    },
    {
      id: "june-20260625-223913-788",
      src: memoryAsset("/memories/june/IMG_20260625_223913_788.jpg"),
      alt: "A memory from June 25, 2026",
      caption: "June 25, 2026",
      date: "June 25, 2026",
    },
  ],
  July: [
    {
      id: "july-20260702-175107",
      src: memoryAsset("/memories/july/IMG_20260702_175107.jpg"),
      alt: "A memory from July 2, 2026",
      caption: "July 2, 2026",
      date: "July 2, 2026",
    },
    {
      id: "july-20260709-205004-187",
      src: memoryAsset("/memories/july/IMG_20260709_205004_187.jpg"),
      alt: "A memory from July 9, 2026",
      caption: "July 9, 2026",
      date: "July 9, 2026",
    },
  ],
  August: [
    {
      id: "august-20260804-201718-217",
      src: memoryAsset("/memories/august/IMG_20260804_201718_217.jpg"),
      alt: "A memory from August 4, 2026",
      caption: "August 4, 2026",
      date: "August 4, 2026",
    },
  ],
  September: [
    {
      id: "september-20260910-221133-876",
      src: memoryAsset("/memories/september/IMG_20260910_221133_876.jpg"),
      alt: "A memory from September 10, 2026",
      caption: "September 10, 2026",
      date: "September 10, 2026",
    },
    {
      id: "september-20260919-004714-178",
      src: memoryAsset("/memories/september/IMG_20260919_004714_178.jpg"),
      alt: "A memory from September 19, 2026",
      caption: "September 19, 2026",
      date: "September 19, 2026",
    },
  ],
  October: [
    {
      id: "october-20261011-234558-596",
      src: memoryAsset("/memories/october/IMG_20261011_234558_596.jpg"),
      alt: "A memory from October 11, 2026",
      caption: "October 11, 2026",
      date: "October 11, 2026",
    },
    {
      id: "october-20261011-235248-578",
      src: memoryAsset("/memories/october/IMG_20261011_235248_578.jpg"),
      alt: "Another memory from October 11, 2026",
      caption: "October 11, 2026",
      date: "October 11, 2026",
    },
    {
      id: "october-20261012-000058-385",
      src: memoryAsset("/memories/october/IMG_20261012_000058_385.jpg"),
      alt: "A memory from October 12, 2026",
      caption: "October 12, 2026",
      date: "October 12, 2026",
    },
    {
      id: "october-20261012-000423-249",
      src: memoryAsset("/memories/october/IMG_20261012_000423_249.jpg"),
      alt: "Another memory from October 12, 2026",
      caption: "October 12, 2026",
      date: "October 12, 2026",
    },
    {
      id: "october-20261012-001053-833",
      src: memoryAsset("/memories/october/IMG_20261012_001053_833.jpg"),
      alt: "A further memory from October 12, 2026",
      caption: "October 12, 2026",
      date: "October 12, 2026",
    },
    {
      id: "october-snapchat-1082620544",
      src: memoryAsset("/memories/october/Snapchat-1082620544.jpg"),
      alt: "An October memory photo",
    },
  ],
  November: [
    {
      id: "november-20261114-170437",
      src: memoryAsset("/memories/november/IMG_20261114_170437.jpg"),
      alt: "A memory from November 14, 2026",
      caption: "November 14, 2026",
      date: "November 14, 2026",
    },
  ],
  December: [
    {
      id: "december-20261218-162346-383",
      src: memoryAsset("/memories/december/IMG_20261218_162346_383.jpg"),
      alt: "A memory from December 18, 2026",
      caption: "December 18, 2026",
      date: "December 18, 2026",
    },
  ],
};

export const memories: MonthMemory[] = monthNames.map((name, index) => ({
  month: index + 1,
  name,
  chapterTitle: [
    "The year began with us",
    "Love in the little moments",
    "A season of blooming",
    "Days we will remember",
    "Warmth, laughter, and light",
    "Our quiet kind of magic",
    "Chasing monsoon skies",
    "Golden days together",
    "Turning a new page",
    "A little glow in the evening",
    "Grateful for every memory",
    "The best chapter yet",
  ][index],
  season: seasons[index],
  photos: photosByMonth[name],
}));
