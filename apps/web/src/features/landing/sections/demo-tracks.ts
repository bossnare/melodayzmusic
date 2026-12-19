// Placeholder preview tracks (replaced by real Jamendo data once the provider is wired).
export type DemoTrack = {
  id: string;
  title: string;
  country: "brazil" | "japan" | "france" | "kenya"; // key of Landing.player.countries
  energy: number; // 0 (calm) .. 100 (energetic)
  license: string;
  from: string;
  to: string;
};

export const DEMO_COUNTRIES = ["brazil", "japan", "france", "kenya"] as const;

export const DEMO_TRACKS: readonly DemoTrack[] = [
  {
    id: "horizon",
    title: "Horizon",
    country: "brazil",
    energy: 70,
    license: "CC BY",
    from: "#5e7fc8",
    to: "#1b2547",
  },
  {
    id: "nuit-blanche",
    title: "Nuit blanche",
    country: "japan",
    energy: 25,
    license: "CC BY-SA",
    from: "#7c6db8",
    to: "#241d44",
  },
  {
    id: "maree",
    title: "Marée",
    country: "france",
    energy: 40,
    license: "CC BY",
    from: "#5c9bb8",
    to: "#15303f",
  },
  {
    id: "aube",
    title: "Aube",
    country: "kenya",
    energy: 55,
    license: "CC BY",
    from: "#b7a593",
    to: "#3a322b",
  },
  {
    id: "lueur",
    title: "Lueur",
    country: "brazil",
    energy: 30,
    license: "CC BY",
    from: "#4f8f9d",
    to: "#12303a",
  },
  {
    id: "orage",
    title: "Orage",
    country: "japan",
    energy: 85,
    license: "CC BY-NC",
    from: "#8a6db0",
    to: "#2a1d4a",
  },
  {
    id: "brume",
    title: "Brume",
    country: "france",
    energy: 20,
    license: "CC BY",
    from: "#7e9bb8",
    to: "#1d2a3a",
  },
  {
    id: "savane",
    title: "Savane",
    country: "kenya",
    energy: 80,
    license: "CC BY",
    from: "#c2955f",
    to: "#3d2a18",
  },
];
