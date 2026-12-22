// Placeholder showcase tracks. Replaced by real Jamendo data once the provider is wired.
export type Track = {
  id: string;
  title: string;
  country: "brazil" | "japan" | "france" | "kenya"; // key of Landing.player.countries
  license: string;
  from: string; // cover gradient start
  to: string; // cover gradient end
  glow: string; // soft background light
};

export const TRACK_SECONDS = 6;

export const TRACKS: readonly Track[] = [
  {
    id: "horizon",
    title: "Horizon",
    country: "brazil",
    license: "CC BY",
    from: "#5e7fc8",
    to: "#1b2547",
    glow: "#4a6bc4",
  },
  {
    id: "nuit-blanche",
    title: "Nuit blanche",
    country: "japan",
    license: "CC BY-SA",
    from: "#7c6db8",
    to: "#241d44",
    glow: "#6a5db0",
  },
  {
    id: "maree",
    title: "Marée",
    country: "france",
    license: "CC BY",
    from: "#5c9bb8",
    to: "#15303f",
    glow: "#3f8aa8",
  },
  {
    id: "aube",
    title: "Aube",
    country: "kenya",
    license: "CC BY",
    from: "#b7a593",
    to: "#3a322b",
    glow: "#a58f7a",
  },
];
