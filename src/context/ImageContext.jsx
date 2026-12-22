"use client";

import { createContext, useContext, useState, useCallback, useMemo } from "react";

const ImageContext = createContext(null);

export function ImageProvider({ children }) {
  const [imageSrc, setImageSrc] = useState(null);

  // El bloqueo de scroll lo gestiona cada overlay de forma centralizada con
  // `lockScroll`/`unlockScroll` (@/lib/scrollLock), NO desde el contexto: si
  // el contexto tocara body.style.overflow directamente, un overlay podía
  // desbloquear el scroll mientras otro seguía abierto.
  const openImage = useCallback((src) => {
    setImageSrc(src);
  }, []);

  const closeImage = useCallback(() => {
    setImageSrc(null);
  }, []);

  const value = useMemo(() => ({ imageSrc, openImage, closeImage }), [imageSrc, openImage, closeImage]);

  return (
    <ImageContext.Provider value={value}>
      {children}
    </ImageContext.Provider>
  );
}

export function useImage() {
  const context = useContext(ImageContext);
  if (!context) {
    throw new Error("useImage debe usarse dentro de un ImageProvider");
  }
  return context;
}

export default ImageContext;
