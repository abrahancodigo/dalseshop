"use client";

import { useLocation } from "react-router-dom";
import styles from "./SnowOverlay.module.css";

const FLAKES = [
  { left: "3%", size: 10, opacity: 0.35, dur: "13s", delay: "-2s", drift: "26px" },
  { left: "8%", size: 7, opacity: 0.22, dur: "17s", delay: "-9s", drift: "-18px" },
  { left: "13%", size: 12, opacity: 0.45, dur: "11s", delay: "-5s", drift: "30px" },
  { left: "19%", size: 8, opacity: 0.25, dur: "15s", delay: "-12s", drift: "-24px" },
  { left: "25%", size: 11, opacity: 0.4, dur: "12s", delay: "-3s", drift: "22px" },
  { left: "31%", size: 6, opacity: 0.18, dur: "18s", delay: "-14s", drift: "-16px" },
  { left: "37%", size: 13, opacity: 0.5, dur: "10s", delay: "-7s", drift: "34px" },
  { left: "43%", size: 7, opacity: 0.22, dur: "16s", delay: "-1s", drift: "-20px" },
  { left: "49%", size: 10, opacity: 0.35, dur: "13s", delay: "-10s", drift: "24px" },
  { left: "55%", size: 8, opacity: 0.25, dur: "15s", delay: "-6s", drift: "-28px" },
  { left: "61%", size: 12, opacity: 0.45, dur: "11s", delay: "-13s", drift: "30px" },
  { left: "67%", size: 6, opacity: 0.18, dur: "18s", delay: "-4s", drift: "-14px" },
  { left: "73%", size: 11, opacity: 0.4, dur: "12s", delay: "-8s", drift: "26px" },
  { left: "79%", size: 9, opacity: 0.3, dur: "14s", delay: "-15s", drift: "-22px" },
  { left: "85%", size: 13, opacity: 0.5, dur: "10s", delay: "-2s", drift: "32px" },
  { left: "91%", size: 7, opacity: 0.22, dur: "16s", delay: "-11s", drift: "-18px" },
  { left: "96%", size: 10, opacity: 0.35, dur: "13s", delay: "-6s", drift: "24px" },
  { left: "6%", size: 14, opacity: 0.55, dur: "9.5s", delay: "-7.5s", drift: "20px" },
  { left: "34%", size: 9, opacity: 0.3, dur: "14.5s", delay: "-3.5s", drift: "-26px" },
  { left: "58%", size: 14, opacity: 0.55, dur: "9.5s", delay: "-9.5s", drift: "18px" },
  { left: "82%", size: 9, opacity: 0.3, dur: "14.5s", delay: "-5.5s", drift: "-24px" },
  { left: "47%", size: 6, opacity: 0.16, dur: "19s", delay: "-16s", drift: "14px" },
];

/* Destellos fijos del fondo navideño: cristales estáticos que titilan
   muy sutilmente. Posiciones deterministas (sin random por render). */
const SPARKLES = [
  { left: "6%", top: "18%", size: 12, opacity: 0.1, dur: "4s", delay: "0s", icon: "❄" },
  { left: "14%", top: "62%", size: 9, opacity: 0.08, dur: "5s", delay: "1.2s", icon: "✦" },
  { left: "22%", top: "35%", size: 14, opacity: 0.12, dur: "3.5s", delay: "0.6s", icon: "❄" },
  { left: "30%", top: "80%", size: 10, opacity: 0.09, dur: "4.5s", delay: "2s", icon: "✦" },
  { left: "38%", top: "12%", size: 8, opacity: 0.07, dur: "5.5s", delay: "1.6s", icon: "✦" },
  { left: "45%", top: "55%", size: 13, opacity: 0.11, dur: "4s", delay: "0.3s", icon: "❄" },
  { left: "53%", top: "25%", size: 9, opacity: 0.08, dur: "5s", delay: "2.4s", icon: "✦" },
  { left: "61%", top: "70%", size: 12, opacity: 0.1, dur: "3.8s", delay: "1s", icon: "❄" },
  { left: "69%", top: "40%", size: 8, opacity: 0.07, dur: "5.2s", delay: "0.8s", icon: "✦" },
  { left: "77%", top: "15%", size: 14, opacity: 0.12, dur: "4.2s", delay: "1.8s", icon: "❄" },
  { left: "84%", top: "60%", size: 10, opacity: 0.09, dur: "4.8s", delay: "0.5s", icon: "✦" },
  { left: "92%", top: "30%", size: 12, opacity: 0.11, dur: "3.6s", delay: "2.2s", icon: "❄" },
  { left: "9%", top: "88%", size: 9, opacity: 0.08, dur: "5.4s", delay: "1.4s", icon: "✦" },
  { left: "48%", top: "90%", size: 8, opacity: 0.07, dur: "5.8s", delay: "0.2s", icon: "✦" },
  { left: "88%", top: "85%", size: 9, opacity: 0.08, dur: "5.1s", delay: "1.9s", icon: "❄" },
];

export default function SnowOverlay() {
  const location = useLocation();

  // Admin, login y preview mantienen su look limpio (mismo criterio que MobileTabBar).
  const isAdminArea =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/auth") ||
    location.pathname.startsWith("/preview");

  if (isAdminArea) return null;

  // El backdrop es HERMANO del overlay, no hijo: el overlay es un stacking
  // context (fixed + z-index 115) y todo lo que contiene pinta encima del
  // contenido. Como hermano fijo con z-index -1, el fondo queda detrás de
  // toda la página y sólo se ve donde el fondo es claro.
  return (
    <>
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true">
        <div className={styles.bgSparkles}>
          {SPARKLES.map((s, i) => (
            <span
              key={i}
              className={styles.sparkle}
              style={{
                left: s.left,
                top: s.top,
                fontSize: s.size,
                animationDuration: s.dur,
                animationDelay: s.delay,
              }}
            >
              {s.icon}
            </span>
          ))}
        </div>
        {FLAKES.map((f, i) => (
          <span
            key={i}
            className={styles.flake}
            style={{
              left: f.left,
              fontSize: f.size,
              opacity: f.opacity,
              animationDuration: f.dur,
              animationDelay: f.delay,
              "--drift": f.drift,
            }}
          >
            ❄
          </span>
        ))}
      </div>
    </>
  );
}
