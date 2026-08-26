"use client";

import { useEffect, useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);

const EXPIRY_SECONDS = 5 * 60;

export default function CheckoutModal({ items, subtotal, onClose, onPaid }) {
  const [status, setStatus] = useState("pending"); // pending | confirming | paid
  const [secondsLeft, setSecondsLeft] = useState(EXPIRY_SECONDS);

  const orderRef = useMemo(
    () =>
      `RG-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`,
    []
  );

  // Payload simulado que codifica el QR. No apunta a ninguna pasarela real.
  const qrValue = useMemo(
    () =>
      JSON.stringify({
        demo: true,
        merchant: "RideGear",
        ref: orderRef,
        amount: subtotal,
        currency: "COP",
        items: items.length,
      }),
    [orderRef, subtotal, items.length]
  );

  // Cuenta regresiva de expiración del código (solo visual/demo)
  useEffect(() => {
    if (status !== "pending") return;
    if (secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [status, secondsLeft]);

  // Simula el tiempo de confirmación de la pasarela tras "escanear"
  useEffect(() => {
    if (status !== "confirming") return;
    const id = setTimeout(() => setStatus("paid"), 1400);
    return () => clearTimeout(id);
  }, [status]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  const expired = secondsLeft <= 0 && status === "pending";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Cerrar checkout"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="relative flex w-full max-w-md flex-col overflow-hidden rounded-sm border border-white/10 bg-steel">
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
          <p className="font-display text-lg font-semibold text-ink">
            Pago con código QR
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="text-steel-text hover:text-ink"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col items-center gap-4 px-6 py-6">
          {status !== "paid" ? (
            <>
              <div className="rounded-sm bg-white p-4">
                <QRCodeSVG
                  value={qrValue}
                  size={200}
                  level="M"
                  fgColor="#14171A"
                  bgColor="#FFFFFF"
                />
              </div>

              <div className="text-center">
                <p className="font-display text-3xl font-bold text-ink">
                  {formatCOP(subtotal)}
                </p>
                <p className="mt-1 text-xs text-steel-text">
                  Referencia de pedido: {orderRef}
                </p>
              </div>

              {status === "pending" && !expired && (
                <p className="text-sm text-steel-text">
                  Escanea el código desde tu app de pagos · expira en{" "}
                  <span className="font-semibold text-rider-yellow">
                    {minutes}:{seconds}
                  </span>
                </p>
              )}

              {expired && (
                <p className="text-sm font-medium text-rider-orange">
                  El código expiró. Genera uno nuevo para continuar.
                </p>
              )}

              {status === "confirming" && (
                <p className="flex items-center gap-2 text-sm text-rider-yellow">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-rider-yellow" />
                  Confirmando pago…
                </p>
              )}

              <button
                type="button"
                disabled={expired || status === "confirming"}
                onClick={() => setStatus("confirming")}
                className="w-full rounded-sm bg-rider-orange py-3 text-sm font-semibold uppercase tracking-wide text-asphalt transition-colors hover:bg-rider-yellow disabled:cursor-not-allowed disabled:opacity-40"
              >
                {status === "confirming"
                  ? "Confirmando…"
                  : "Escanear y pagar"}
              </button>

              {expired && (
                <button
                  type="button"
                  onClick={() => {
                    setSecondsLeft(EXPIRY_SECONDS);
                    setStatus("pending");
                  }}
                  className="w-full rounded-sm border border-white/10 py-2.5 text-sm font-medium text-ink hover:border-rider-orange/50"
                >
                  Generar nuevo código
                </button>
              )}

              <p className="text-center text-[10px] text-steel-text/40">
               
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rider-orange/15 text-3xl text-rider-orange">
                ✓
              </div>
              <p className="font-display text-2xl font-bold text-ink">
                Pago confirmado
              </p>
              <p className="text-sm text-steel-text">
                Pedido {orderRef} por {formatCOP(subtotal)}
              </p>
              <p className="max-w-xs text-[11px] text-steel-text/70">
                Simulación completada — en un entorno real, aquí se
                confirmaría el pedido con la pasarela de pagos conectada.
              </p>
              <button
                type="button"
                onClick={onPaid}
                className="mt-2 w-full rounded-sm bg-rider-orange py-3 text-sm font-semibold uppercase tracking-wide text-asphalt hover:bg-rider-yellow"
              >
                Listo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
