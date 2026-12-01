import { packages } from "./tours";

export const durations = ["Up to 6 days", "7–9 days", "10 days or more"];

export const durationBand = (days: number) => durations[days <= 6 ? 0 : days <= 9 ? 1 : 2];

export const travelStyles = [...new Set(packages.map((p) => p.category))];
