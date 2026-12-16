export const miraRepo = 'TechMW26/MIRA';
export const miraTag = 'v1.2.0';
export const miraReleasePage = `https://github.com/${miraRepo}/releases/tag/${miraTag}`;

const release = `https://github.com/${miraRepo}/releases/download/${miraTag}`;
export const miraInstallers = {
  mac: `${release}/MIRA-1.2.0-macOS-Universal.dmg`,
  windows: `${release}/MIRA-1.2.0-Windows-x64-Setup.exe`,
};
