"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { waLink } from "@/lib/content";

// En /contacto ya hay una tarjeta de WhatsApp grande y dedicada arriba de todo:
// el botón flotante ahí es redundante, así que se oculta solo en esa página.
export default function WhatsAppFab() {
  const pathname = usePathname();
  const hidden = pathname.startsWith("/contacto");

  // Burbuja de presentación del asistente: aparece sola a los pocos segundos
  // para mostrar que del otro lado hay un bot que responde al instante (no
  // solo un link a WhatsApp), y se puede cerrar sin salir del sitio.
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (hidden || dismissed) return;
    const showTimer = setTimeout(() => setBubbleVisible(true), 2800);
    return () => clearTimeout(showTimer);
  }, [hidden, dismissed]);

  useEffect(() => {
    if (!bubbleVisible) return;
    const hideTimer = setTimeout(() => setBubbleVisible(false), 11000);
    return () => clearTimeout(hideTimer);
  }, [bubbleVisible]);

  return (
    <div
      className={`fab-wrap${hidden ? " fab-hidden" : ""}`}
      aria-hidden={hidden}
    >
      {bubbleVisible && (
        <div className="fab-bubble reveal-scale in-view">
          <button
            type="button"
            className="fab-bubble__close"
            aria-label="Cerrar"
            onClick={() => {
              setBubbleVisible(false);
              setDismissed(true);
            }}
          >
            <Icon name="x" bare />
          </button>
          <a
            href={waLink(
              "Hola! Quiero consultar sobre insumos y servicios de Verdeos.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="fab-bubble__body"
          >
            <span className="fab-bubble__avatar">
              <Icon name="bot" bare />
            </span>
            <span>
              <strong>Asistente virtual Verdeos</strong>
              <span className="fab-bubble__text">
                👋 ¡Hola! Puedo darte tu saldo, buscarte un producto en stock o
                pasarte con un especialista. Escribime.
              </span>
            </span>
          </a>
        </div>
      )}
      <a
        href={waLink(
          "Hola! Quiero consultar sobre insumos y servicios de Verdeos.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-whatsapp pulse"
        tabIndex={hidden ? -1 : 0}
        aria-label="Hablar con el asistente virtual por WhatsApp"
      >
        <Icon name="bot" />
        <span className="fab-whatsapp__badge">
          <Icon name="whatsapp" bare />
        </span>
      </a>
    </div>
  );
}
