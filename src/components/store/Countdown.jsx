"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import styles from "./Countdown.module.css";

/* ============================================================
   Cuentas regresivas navideñas del footer
   Zona horaria: República de El Salvador (America/El_Salvador,
   UTC-6, sin horario de verano).
   ============================================================ */

const TZ = "America/El_Salvador";

export function nowInTZ() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: TZ }));
}

/* Fecha objetivo (medianoque inicia ese día); si ya pasó este año,
   apunta al mismo día del próximo año. */
export function targetDate(month, day, hour = 0, minute = 0) {
  const now = nowInTZ();
  let target = new Date(now.getFullYear(), month - 1, day, hour, minute, 0, 0);
  if (target <= now) {
    target = new Date(
      now.getFullYear() + 1,
      month - 1,
      day,
      hour,
      minute,
      0,
      0
    );
  }
  return target;
}

/* Copos fijos (no aleatorios) para que no "bailen" entre renders. */
const SNOWFLAKES = [
  { left: "8%", duration: "11s", delay: "0s", size: 11, opacity: 0.55 },
  { left: "18%", duration: "14s", delay: "2.5s", size: 8, opacity: 0.4 },
  { left: "28%", duration: "10s", delay: "5s", size: 13, opacity: 0.6 },
  { left: "38%", duration: "13s", delay: "1.2s", size: 9, opacity: 0.45 },
  { left: "50%", duration: "12s", delay: "3.8s", size: 12, opacity: 0.55 },
  { left: "60%", duration: "9.5s", delay: "6.4s", size: 8, opacity: 0.4 },
  { left: "70%", duration: "13.5s", delay: "0.8s", size: 14, opacity: 0.6 },
  { left: "80%", duration: "10.5s", delay: "4.6s", size: 9, opacity: 0.45 },
  { left: "90%", duration: "12.5s", delay: "2s", size: 11, opacity: 0.5 },
];

export function Countdown({
  label,
  emoji,
  accent = "red",
  target,
  today = false,
  todayMsg,
  message,
  finishedMsg,
}) {
  const [timeLeft, setTimeLeft] = useState(() =>
    target ? target - nowInTZ() : 0
  );

  useEffect(() => {
    if (!target) return undefined;
    setTimeLeft(target - nowInTZ());
    const timer = setInterval(() => {
      const diff = target - nowInTZ();
      setTimeLeft(diff > 0 ? diff : 0);
      if (diff <= 0) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [target]);

  const finished = !target || timeLeft <= 0;

  const parts = useMemo(() => {
    if (finished) return null;
    const days = Math.floor(timeLeft / 86400000);
    const hours = Math.floor((timeLeft % 86400000) / 3600000);
    const minutes = Math.floor((timeLeft % 3600000) / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000);
    const pad = (n) => String(n).padStart(2, "0");
    return [
      { key: "d", label: "Días", value: pad(Math.min(days, 99)) },
      { key: "h", label: "Hrs", value: pad(hours) },
      { key: "m", label: "Min", value: pad(minutes) },
      { key: "s", label: "Seg", value: pad(seconds) },
    ];
  }, [finished, timeLeft]);

  return (
    <div
      className={`${styles.card} ${styles[`card_${accent}`]} ${
        finished ? styles.cardDone : ""
      }`}
    >
      <div className={styles.cardTop}>
        <span className={styles.emoji} aria-hidden="true">{emoji}</span>
        <span className={styles.label}>{label}</span>
      </div>

      {finished ? (
        <p className={styles.doneMsg}>{today ? todayMsg : finishedMsg}</p>
      ) : (
        <>
          <div className={styles.digits} role="timer" aria-live="off">
            {parts.map((p, i) => (
              <Fragment key={p.key}>
                {i > 0 && <span className={styles.sep} aria-hidden="true">:</span>}
                <div className={styles.unit}>
                  {/* key = valor: remonta el chip al cambiar → animación pop */}
                  <span key={p.value} className={styles.chip}>
                    {p.value}
                  </span>
                  <span className={styles.unitLabel}>{p.label}</span>
                </div>
              </Fragment>
            ))}
          </div>
          {message && <p className={styles.msg}>{message}</p>}
        </>
      )}
    </div>
  );
}

export default function Countdowns() {
  const now = nowInTZ();
  const esNocheBuena = now.getMonth() === 11 && now.getDate() === 24;

  const nocheBuena = esNocheBuena ? null : targetDate(12, 24, 0, 0);
  /* Medianoche que abre el 1 de enero = cierre del 31 de diciembre. */
  const anioNuevo = targetDate(1, 1, 0, 0);

  return (
    <section
      className={styles.section}
      aria-label="Cuenta regresiva a fechas especiales"
    >
      <div className={styles.snow} aria-hidden="true">
        {SNOWFLAKES.map((f, i) => (
          <span
            key={i}
            className={styles.flake}
            style={{
              left: f.left,
              fontSize: f.size,
              opacity: f.opacity,
              animationDuration: f.duration,
              animationDelay: f.delay,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <h3 className={styles.title}>
        <span aria-hidden="true">🎄</span> Cuenta regresiva{" "}
        <span aria-hidden="true">🎆</span>
      </h3>

      <div className={styles.row}>
        <Countdown
          label="Noche Buena"
          emoji="🎄"
          accent="red"
          target={nocheBuena}
          today={esNocheBuena}
          todayMsg="¡Hoy es Noche Buena! 🎄"
          finishedMsg="¡Feliz Noche Buena! 🎄"
          message="Que el Niño Dios nazca en nuestros corazones y los llene de amor y paz."
        />
        <Countdown
          label="Año Nuevo"
          emoji="🎆"
          accent="gold"
          target={anioNuevo}
          today={false}
          finishedMsg="¡Feliz Año Nuevo! 🎉"
          message="Les deseamos un año nuevo lleno de bendiciones y felicidad."
        />
      </div>
    </section>
  );
}
