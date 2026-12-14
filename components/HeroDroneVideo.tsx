"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Tarjeta de la derecha del hero de Inicio (solo se ve en la compu, desde 1024 px).
// Muestra nuestro propio T100 en video, encuadrado siguiendo al drone.
//
// Primero se dibuja la foto fija (el cuadro del video con el drone de cerca). El video se monta
// recién cuando la pantalla es de compu y la persona no pidió "reducir movimiento": así en el
// celular, donde esta tarjeta está oculta, no se baja el video.
export default function HeroDroneVideo() {
  const [conVideo, setConVideo] = useState(false);

  useEffect(() => {
    const compu = window.matchMedia("(min-width: 1024px)");
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const decidir = () => setConVideo(compu.matches && !quieto.matches);
    decidir();
    compu.addEventListener("change", decidir);
    quieto.addEventListener("change", decidir);
    return () => {
      compu.removeEventListener("change", decidir);
      quieto.removeEventListener("change", decidir);
    };
  }, []);

  return (
    <>
      <Image
        src="/images/hero-t100-tarjeta-poster.jpg"
        alt="Nuestro drone DJI Agras T100 volando sobre un lote de trigo"
        fill
        sizes="(min-width: 1024px) 40vw, 90vw"
        style={{ objectFit: "cover" }}
        priority
      />
      {conVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-t100-tarjeta-poster.jpg"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source src="/videos/hero-t100-tarjeta.webm" type="video/webm" />
          <source src="/videos/hero-t100-tarjeta.mp4" type="video/mp4" />
        </video>
      )}
    </>
  );
}
