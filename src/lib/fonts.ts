import { Geist } from "next/font/google";

/** Used by the Home intro and the About statement only, so it isn't loaded on other pages. */
export const geist = Geist({ subsets: ["latin"], display: "swap" });
