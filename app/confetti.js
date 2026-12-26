"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carrega a lib só depois da hidratação, fora do bundle inicial
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const PIECES = 250;

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // setState só dentro de callbacks, nunca direto no corpo do effect
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }
    function update() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }
    const id = requestAnimationFrame(update);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!size || done) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={PIECES}
      recycle={false}
      // desmonta o canvas ao terminar, liberando o loop de animação
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
