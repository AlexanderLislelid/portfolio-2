export type Availability = {
  status: string;
  role: string;
  mode: string[];
  location: string[];
  available: string;
};

export const availability: Availability = {
  status: "open_to_work",
  role: "frontend_developer",
  mode: ["full-time", "part-time", "contract", "freelance"],
  location: ["on-site", "remote", "hybrid"],
  available: "January 2027",
};
