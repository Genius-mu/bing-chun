// The homepage scroll story: five Google Flow clips played back as frame sequences.
// Order here is the order they play while scrolling.
export type StoryClip = {
  key: string;
  frames: number;
  // Backdrop colour sampled from the clip, used to tint the page and pick nav colour.
  tone: "light" | "dark";
};

export const STORY_CLIPS: StoryClip[] = [
  { key: "explode", frames: 94, tone: "light" },
  { key: "orbit", frames: 94, tone: "light" },
  { key: "dive", frames: 94, tone: "dark" },
  { key: "pour", frames: 94, tone: "dark" },
  { key: "assemble", frames: 94, tone: "light" },
];

export const framePath = (key: string, index: number) =>
  `/frames/${key}/${String(index + 1).padStart(3, "0")}.webp`;
