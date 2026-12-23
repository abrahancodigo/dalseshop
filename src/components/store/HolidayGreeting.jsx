"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { HiOutlineXMark } from "react-icons/hi2";
import { useStore } from "@/context/StoreContext";
import { useBackToClose } from "@/hooks/useBackToClose";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import { Countdown, nowInTZ, targetDate } from "./Countdown";
import styles from "./HolidayGreeting.module.css";

/* ============================================================
   Saludo navideño: pop-up "¡Feliz Navidad y próspero Año Nuevo
   2027" al abrir la tienda.

   Incluye:
   - Logo de la tienda (StoreContext.settings.logo, con fallback
     a las iniciales del nombre, igual que la página de login).
   - Las MISMAS cuentas regresivas del footer (Noche Buena y Año
     Nuevo), reutilizando el componente Countdown y su lógica de
     zona horaria America/El_Salvador (nowInTZ/targetDate).

   Reglas de aparición:
   - Sólo en la página de Inicio ("/"): aparece cada vez que se
     entra a Inicio o se recarga la página; al navegar a otra
     ruta se oculta.
   - Admin, login y preview se mantienen limpios (mismo criterio
     que SnowOverlay/MobileTabBar).
   ============================================================ */

/* Copos fijos dentro de la tarjeta (no aleatorios por render,
   mismo patrón determinista que SnowOverlay). */
const CARD_SNOW = [
  { left: "5%", size: 10, dur: "6.5s", delay: "0s", drift: "16px", opacity: 0.55 },
  { left: "14%", size: 7, dur: "8.5s", delay: "2.1s", drift: "-12px", opacity: 0.35 },
  { left: "23%", size: 12, dur: "5.8s", delay: "1.2s", drift: "20px", opacity: 0.6 },
  { left: "32%", size: 8, dur: "7.6s", delay: "3.4s", drift: "-18px", opacity: 0.4 },
  { left: "41%", size: 10, dur: "6.2s", delay: "0.6s", drift: "14px", opacity: 0.5 },
  { left: "50%", size: 6, dur: "9s", delay: "4.2s", drift: "-10px", opacity: 0.3 },
  { left: "58%", size: 11, dur: "6.8s", delay: "1.8s", drift: "18px", opacity: 0.55 },
  { left: "67%", size: 8, dur: "8s", delay: "3s", drift: "-16px", opacity: 0.38 },
  { left: "76%", size: 12, dur: "5.5s", delay: "0.3s", drift: "22px", opacity: 0.6 },
  { left: "85%", size: 7, dur: "8.8s", delay: "2.6s", drift: "-14px", opacity: 0.32 },
  { left: "93%", size: 10, dur: "6.4s", delay: "1.5s", drift: "12px", opacity: 0.5 },
  { left: "28%", size: 6, dur: "9.4s", delay: "5s", drift: "-8px", opacity: 0.25 },
];

/* Luces del arbolito: posiciones y colores fijos (mismo patrón
   determinista que SnowOverlay) para que no "bailen" entre renders. */
const TREE_LIGHTS = [
  { top: "22%", left: "50%", color: "#FFD54F", dur: "1.6s", delay: "0s" },
  { top: "40%", left: "38%", color: "#FF5252", dur: "1.3s", delay: "0.4s" },
  { top: "44%", left: "62%", color: "#40C4FF", dur: "1.8s", delay: "0.8s" },
  { top: "60%", left: "29%", color: "#69F0AE", dur: "1.5s", delay: "0.2s" },
  { top: "63%", left: "50%", color: "#FF4081", dur: "1.4s", delay: "1s" },
  { top: "61%", left: "71%", color: "#FFD54F", dur: "1.7s", delay: "0.6s" },
  { top: "82%", left: "23%", color: "#40C4FF", dur: "1.45s", delay: "0.9s" },
  { top: "85%", left: "43%", color: "#FF5252", dur: "1.65s", delay: "0.3s" },
  { top: "83%", left: "63%", color: "#69F0AE", dur: "1.35s", delay: "0.55s" },
  { top: "86%", left: "79%", color: "#FFD54F", dur: "1.55s", delay: "1.1s" },
];

export default function HolidayGreeting() {
  const location = useLocation();
  const { settings, loading: storeLoading } = useStore();
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const ctaRef = useRef(null);

  // Admin, login y preview mantienen su look limpio.
  const isAdminArea =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/auth") ||
    location.pathname.startsWith("/preview");

  const isHome = location.pathname === "/";

  /* En Inicio el saludo aparece cada vez que se entra o se recarga
     la página. Espera a que carguen las settings de la tienda para
     que el logo ya esté disponible. */
  useEffect(() => {
    if (!isHome || isAdminArea || storeLoading) return undefined;
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, [isHome, isAdminArea, storeLoading]);

  /* Al navegar fuera de Inicio, ocultar el saludo de inmediato. */
  useEffect(() => {
    if (!isHome) {
      setVisible(false);
      setClosing(false);
    }
  }, [isHome]);

  /* Scroll lock centralizado + foco en el CTA al abrir. */
  useEffect(() => {
    if (!visible) return undefined;
    lockScroll();
    const focusTimer = setTimeout(() => ctaRef.current?.focus(), 500);
    return () => {
      unlockScroll();
      clearTimeout(focusTimer);
    };
  }, [visible]);

  const handleClose = useCallback(() => {
    setClosing((wasClosing) => {
      if (wasClosing) return wasClosing;
      setTimeout(() => {
        setVisible(false);
        setClosing(false);
      }, 380);
      return true;
    });
  }, []);

  /* Botón atrás del navegador cierra el pop-up (mobile). */
  useBackToClose(visible && !closing, handleClose);

  /* Tecla Escape también cierra. */
  useEffect(() => {
    if (!visible) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, handleClose]);

  /* Misma lógica que el footer: zona horaria El Salvador. Los puntos
     de cuenta regresiva son las 11:59 pm del 24 de dic (Noche Buena)
     y las 11:59 pm del 31 de dic (Año Nuevo). targetDate es
     compartida con Countdown.jsx — una sola fuente de verdad.
     useMemo: el objetivo no cambia durante la vida del pop-up.
     (Ojo: los hooks van ANTES del early-return de abajo.) */
  const nocheBuena = useMemo(() => targetDate(12, 24, 23, 59), []);
  const anioNuevo = useMemo(() => targetDate(12, 31, 23, 59), []);

  /* Cuando la cuenta del 31 llega a 0:00, el pop-up COMPLETO se
     atenúa al 50% (clase .dimmed en el backdrop). */
  const [seasonOver, setSeasonOver] = useState(() => nowInTZ() >= anioNuevo);
  useEffect(() => {
    if (seasonOver) return undefined;
    const timer = setInterval(() => {
      if (nowInTZ() >= anioNuevo) setSeasonOver(true);
    }, 1000);
    return () => clearInterval(timer);
  }, [seasonOver, anioNuevo]);

  if (!visible || isAdminArea) return null;

  const storeName = settings?.name || "DalseShop";
  const initials = storeName.replace(/[^\p{L}\p{N}]/gu, "").substring(0, 2).toUpperCase() || "DS";

  return (
    <div
      className={`${styles.backdrop} ${closing ? styles.backdropClosing : ""} ${
        seasonOver ? styles.dimmed : ""
      }`}
      onClick={handleClose}
    >
      <div
        className={`${styles.card} ${closing ? styles.cardClosing : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-greeting-title"
        onClick={(event) => event.stopPropagation()}
      >
        {/* X para cerrar el saludo */}
        <button
          type="button"
          className={styles.closeBtn}
          onClick={handleClose}
          aria-label="Cerrar saludo navideño"
        >
          <HiOutlineXMark size={20} />
        </button>

        {/* Copos que caen dentro de la tarjeta */}
        <div className={styles.snowfall} aria-hidden="true">
          {CARD_SNOW.map((f, i) => (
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

        {/* Logo de la tienda (sin marco: se muestra tal cual) */}
        {settings?.logo ? (
          <img
            className={styles.logo}
            src={settings.logo}
            alt={`Logo de ${storeName}`}
          />
        ) : (
          <span className={styles.logoFallback} aria-hidden="true">
            {initials}
          </span>
        )}

        <p className={styles.from}>{storeName} te desea</p>

        {/* Arbolito navideño con luces parpadeantes (CSS puro) */}
        <div className={styles.tree} aria-hidden="true">
          <span className={styles.treeStar}>★</span>
          <span className={`${styles.treeTier} ${styles.tier1}`} />
          <span className={`${styles.treeTier} ${styles.tier2}`} />
          <span className={`${styles.treeTier} ${styles.tier3}`} />
          <span className={styles.treeTrunk} />
          {TREE_LIGHTS.map((light, i) => (
            <span
              key={i}
              className={styles.treeLight}
              style={{
                top: light.top,
                left: light.left,
                "--light": light.color,
                animationDuration: light.dur,
                animationDelay: light.delay,
              }}
            />
          ))}
          <span className={styles.treeSide} style={{ left: "-8px" }}>🎁</span>
          <span className={styles.treeSide} style={{ right: "-8px", animationDelay: "1.4s" }}>🔔</span>
          <span className={styles.treeGlow} />
        </div>

        <h2 id="holiday-greeting-title" className={styles.title}>
          ¡Feliz Navidad!
        </h2>

        <p className={styles.subtitle}>y próspero</p>

        <div className={styles.year}>2027</div>

        <p className={styles.message}>
          Que esta Navidad llene tu hogar de amor y paz, y que el 2027
          venga cargado de bendiciones. ¡Gracias por acompañarnos un año más!
        </p>

        {/* Cuentas regresivas del footer (hora de El Salvador).
            Sin el mensaje descriptivo para mantener el pop-up compacto;
            el footer los conserva completos. */}
        <div className={styles.countdownRow}>
          <Countdown
            label="Noche Buena"
            emoji="🎄"
            accent="red"
            target={nocheBuena}
            dimWhenFinished={false}
          />
          <Countdown
            label="Año Nuevo"
            emoji="🎆"
            accent="gold"
            target={anioNuevo}
            dimWhenFinished={false}
          />
        </div>

        <button
          ref={ctaRef}
          type="button"
          className={styles.cta}
          onClick={handleClose}
        >
          ¡Feliz Año Nuevo! 🎉
        </button>
      </div>
    </div>
  );
}
