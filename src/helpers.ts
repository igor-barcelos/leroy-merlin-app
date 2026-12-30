import { generateHelpers } from "skybridge/web";
import type { AppType } from "./types.js";

export const { useToolInfo, useCallTool } = generateHelpers<AppType>();
