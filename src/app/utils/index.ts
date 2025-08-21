export const updateClock = () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const hour = now.getHours();
  const minute = now.getMinutes().toString().padStart(2, "0");
  return `${month}月${day}日 ${hour}:${minute}`;
};

export const timeStringToUnix = (dateStr: string, timeStr: string): number => {
  // dateStr: "2025-08-16" または "2025/08/16"
  const [hour, minute] = timeStr.split(":").map(Number);
  // スラッシュ区切りの場合はハイフンに変換
  const safeDateStr = dateStr.replace(/\//g, "-");
  const date = safeDateStr ? new Date(safeDateStr) : new Date();
  date.setHours(hour, minute, 0, 0);
  return Math.floor(date.getTime() / 1000);
};

export const calcTaskColor = (taskType: number) => {
  let bgColor = "";
  let fgColor = "";
  switch (taskType) {
    case 1:
      bgColor = "#FFEE00";
      fgColor = "#000";
      break;
    case 2:
      bgColor = "#DB4C39";
      fgColor = "#fff";
      break;
    case 3:
      bgColor = "#52BD12";
      fgColor = "#fff";
      break;
    case 4:
      bgColor = "#5CE3EC";
      fgColor = "#fff";
      break;
    case 5:
      bgColor = "#2C67FF";
      fgColor = "#fff";
      break;
    case 6:
      bgColor = "#A8A8A8";
      fgColor = "#fff";
      break;
    default:
      bgColor = "#FFFFFF";
      fgColor = "#000";
      break;
  }
  return { bgColor, fgColor };
};

const lightenColor = (hex: string) => {
  // 例: "#FFEE00" → [255, 238, 0]
  const rgb = hex
    .replace("#", "")
    .match(/.{2}/g)
    ?.map((v) => parseInt(v, 16));
  if (!rgb || rgb.length !== 3) return hex;

  const lightRgb = rgb.map((c) => Math.round((c + 255) / 2));
  // RGB → HEX
  const lightHex =
    "#" + lightRgb.map((c) => c.toString(16).padStart(2, "0")).join("");
  return lightHex;
};

export const calcPlanTaskColor = (taskType: number) => {
  const { bgColor, fgColor } = calcTaskColor(taskType);
  const bgLightenColor = lightenColor(bgColor);
  return { bgColor: bgLightenColor, fgColor };
};

export const POPUP_ROW_HEIGHT = "52px";
export const POPUP_COMMON_BUTTON_COLOR = {
  backgroundColor: "#9DC3E6",
  color: "#000",
};
export const POPUP_COMMON_SHADE_STYLE = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  display: "flex",
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(255, 255, 255, 0.5)",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};
