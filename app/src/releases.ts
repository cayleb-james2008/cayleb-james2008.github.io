// Real capture releases per project. Generated from the files in assets/projects/frames (one webp per release and theme, made from
// assets/projects/captures). Oldest first. A release id is the digits of the version: "1310" is 1.31.0, "0400" is 0.40.0, "130" is 1.3.0.
export type ProjectKey = "fleet" | "ergon" | "openro" | "openbell";
export type Theme = "light" | "dark";

export const releases: Record<ProjectKey, string[]> = {
  fleet: ["120", "140", "150", "170", "180", "190", "1100", "1120", "1130", "1140", "1150", "1160", "1170", "1180", "1190", "1200", "1210", "1220", "1230", "1240", "1250", "1260", "1270", "1280", "1290", "1300", "1310"],
  ergon: ["0160", "0170", "0180", "0190", "0210", "0230", "0240", "0250", "0260", "0270", "0280", "0290", "0300", "0310", "0320", "0330", "0340", "0350", "0360", "0370", "0380", "0390", "0400"],
  openro: ["130", "160", "180", "190", "1100", "1110", "1130", "1140", "1150", "1160", "1170", "1180", "1190", "1200", "1210", "1220", "1230", "1240", "1250", "1260", "1270", "1280", "1290", "1300"],
  openbell: ["0360"],
};

export const versionLabel = (id: string) => (id.length === 4 ? `${id[0]}.${Number(id.slice(1, 3))}.${id[3]}` : `${id[0]}.${id[1]}.${id[2]}`);
export const frameSrc = (project: ProjectKey, id: string, theme: Theme) => `/assets/projects/frames/${project}-v${id}-${theme}.webp`;
