"use client";
import { useEffect } from "react";
import { quimica } from "./quimica";
import { events } from "./events";
import { initOverlays } from "./overlays";

export default function Overlays() {
  useEffect(() => initOverlays({ events, quimica, src: (n: string) => `/images/${n}.jpg` }), []);
  return null;
}
