"use client";

import { useState } from "react";
import Icon, { IconName } from "@/components/Icon";

type Bubble = { from: "in" | "out"; text: React.ReactNode };
type TabId = "stock" | "saldo" | "comprobantes";

const SALDO_MSGS: Bubble[] = [
  { from: "in", text: "Hola! Quiero consultar mi saldo" },
  {
    from: "out",
    text: "👋 ¡Claro! Pasame tu CUIT y tu código de cliente, cada uno en su línea.",
  },
  {
    from: "in",
    text: (
      <>
        30123456789
        <br />
        US0001
      </>
    ),
  },
  {
    from: "out",
    text: (
      <>
        Tu saldo es de <strong>USD ----</strong> 💵. ¡Gracias por confiar en
        nosotros! 🌾
      </>
    ),
  },
];

const STOCK_MSGS: Bubble[] = [
  { from: "in", text: "Tenés Power?" },
  {
    from: "out",
    text: (
      <>
        ✅ ¡Sí! Comercializamos <strong>Power Plus</strong>.
        <br />
        Para coordinar precio, cantidad y disponibilidad te paso con nuestro
        asesor 👇
      </>
    ),
  },
];

const COMPROBANTES_MSGS: Bubble[] = [
  { from: "in", text: "Necesito una factura" },
  {
    from: "out",
    text: (
      <>
        📄 Estos son tus últimos comprobantes:
        <br />
        <br />
        1. RC 300018025 — 09/09
        <br />
        2. DC A0000600008530 — 09/09
        <br />
        3. DC A0000600008531 — 09/09
        <br />
        <br />
        👉 Respondé con el número del que querés recibir en PDF.
      </>
    ),
  },
  { from: "in", text: "1" },
  {
    from: "out",
    text: (
      <>
        <span className="chat-bubble__file">
          <Icon name="file" bare style={{ width: 18, height: 18 }} />
          RC-300018025.pdf
        </span>
        ✅ Acá tenés tu comprobante 📄
        <br />
        <br />
        👉 Si querés ver otro, respondé con el número. Si ya terminaste, escribí{" "}
        <strong>0</strong>.
      </>
    ),
  },
];

const TABS: { id: TabId; label: string; icon: IconName }[] = [
  { id: "stock", label: "Buscar productos", icon: "search" },
  { id: "saldo", label: "Saldo de cuenta", icon: "clipboard" },
  { id: "comprobantes", label: "Mis comprobantes", icon: "file" },
];

export default function AssistantChatDemo() {
  const [tab, setTab] = useState<TabId>("stock");
  const msgs =
    tab === "stock"
      ? STOCK_MSGS
      : tab === "saldo"
        ? SALDO_MSGS
        : COMPROBANTES_MSGS;

  return (
    <div
      className="reveal-scale chat-preview"
      style={{ transitionDelay: "160ms" }}
    >
      <div className="chat-preview__head">
        <span className="chat-preview__avatar">
          <Icon name="bot" bare />
        </span>
        <div>
          <strong>Asistente Verdeos</strong>
          <span>En línea</span>
        </div>
      </div>

      <div
        className="chat-demo-tabs"
        role="tablist"
        aria-label="Ejemplos de conversación"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`chat-demo-tab${tab === t.id ? " chat-demo-tab--active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            <Icon name={t.icon} bare style={{ width: 14, height: 14 }} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="chat-preview__body" key={tab}>
        {msgs.map((b, i) => (
          <div
            key={i}
            className={`chat-bubble chat-bubble--${b.from}`}
            style={{ animationDelay: `${i * 140}ms` }}
          >
            {b.text}
          </div>
        ))}
      </div>
    </div>
  );
}
