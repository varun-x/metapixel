import { NAME, DESCRIPTION } from "@/constants";
import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: NAME,
  description: DESCRIPTION,
  icons: [{ rel: "icon", url: "/favicon.ico" }]
}
