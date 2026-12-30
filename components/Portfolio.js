"use client";
import { useEffect } from "react";
import markup from "./markup";
import initPortfolio from "./initPortfolio";

export default function Portfolio() {
  useEffect(() => {
    if (window.__portfolioReady) return;
    window.__portfolioReady = true;
    initPortfolio();
  }, []);
  return <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: markup }} />;
}
