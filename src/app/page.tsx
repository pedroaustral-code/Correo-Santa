"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import {
  CheckIcon,
  ChristmasTreeIcon,
  CopyIcon,
  DownloadIcon,
  ElfIcon,
  EnvelopeIcon,
  MailboxIcon,
  PrinterIcon,
  SantaIcon,
  SleighIcon,
  SnowflakeIcon,
  WriteNewIcon,
} from "@/components/Icons";
import { NorthPoleBackground } from "@/components/NorthPoleBackground";
import { Snowfall } from "@/components/Snowfall";
import { descargarPostalComoImagen } from "@/lib/postcardImage";
import { MAX_CARTA_LENGTH } from "@/lib/santa";

type TabKey = "postal" | "recientes";

interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

interface ErroresCampo {
  nombre?: string;
  ciudad?: string;
  carta?: string;
}

const SUGERENCIAS_CARTA = [
  {
    etiqueta: "Deseos en familia",
    texto:
      "Querido Santa, este año quiero agradecer por mi familia y pedir salud, paz y muchos momentos felices juntos.",
  },
  {
    etiqueta: "Saludo a Rodolfo y los elfos",
    texto:
      "¡Hola Santa! Espero que tú, los elfos y Rodolfo estén muy bien en el Polo Norte preparando el trineo para Nochebuena.",
  },
  {
    etiqueta: "Mi propósito navideño",
    texto:
      "Este año me esforcé mucho por aprender y ayudar a los demás. Me encantaría recibir una sorpresa especial bajo el árbol.",
  },
  {
    etiqueta: "Nochebuena mágica",
    texto:
      "Dejaremos leche y galletas cerca de la ventana para ti y una zanahoria para Rodolfo. ¡Feliz Navidad!",
  },
];

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function dividirParrafos(texto: string): string[] {
  return texto
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [tabActiva, setTabActiva] = useState<TabKey>("postal");
  const [enviando, setEnviando] = useState(false);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [erroresCampo, setErroresCampo] = useState<ErroresCampo>({});

  const [postalActual, setPostalActual] = useState<CartaReciente | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaReciente[]>([]);
  const [sugerenciaPendiente, setSugerenciaPendiente] = useState<{
    etiqueta: string;
    texto: string;
  } | null>(null);
  const [copiado, setCopiado] = useState(false);

  const buzonRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      document.body.classList.remove("print-legal-size");
    };
  }, []);

  // Bloquea scroll y tecla Escape mientras el modal de confirmación está abierto
  useEffect(() => {
    if (!sugerenciaPendiente) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function bloquearEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
      }
    }

    window.addEventListener("keydown", bloquearEscape, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", bloquearEscape, true);
    };
  }, [sugerenciaPendiente]);

  const desplazarAlBuzonEnMovil = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1023px)").matches
    ) {
      buzonRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const cargarRecientes = useCallback(async () => {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaReciente[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso; el usuario aún puede enviar su carta
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    cargarRecientes();
  }, [cargarRecientes]);

  function limpiarErrorCampo(campo: keyof ErroresCampo) {
    setErroresCampo((prev) => {
      if (!prev[campo]) return prev;
      const siguiente = { ...prev };
      delete siguiente[campo];
      return siguiente;
    });
  }

  function aplicarSugerencia(textoSugerido: string) {
    setError(null);
    limpiarErrorCampo("carta");
    setCarta(textoSugerido.slice(0, MAX_CARTA_LENGTH));
    setSugerenciaPendiente(null);
  }

  function seleccionarSugerencia(sug: { etiqueta: string; texto: string }) {
    if (carta.trim().length > 0 && carta.trim() !== sug.texto.trim()) {
      setSugerenciaPendiente(sug);
      return;
    }
    aplicarSugerencia(sug.texto);
  }

  function limpiarFormulario() {
    setNombre("");
    setCiudad("");
    setCarta("");
    setError(null);
    setErroresCampo({});
    setSugerenciaPendiente(null);
    setPostalActual(null);
    setTabActiva("postal");
    setCopiado(false);
    document.getElementById("nombre")?.focus();
  }

  async function copiarTextoPostal() {
    if (!postalActual) return;
    const texto = `Correo Aéreo • Polo Norte\nPara: ${postalActual.nombre} (${postalActual.ciudad})\n\n${postalActual.respuesta}\n\nSanta Claus, Polo Norte\nMatasellos: ${formatearFecha(postalActual.createdAt)}`;

    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const area = document.createElement("textarea");
      area.value = texto;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }

    setCopiado(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopiado(false), 2200);
  }

  function descargarPostal() {
    if (!postalActual) return;
    descargarPostalComoImagen(
      postalActual,
      formatearFecha(postalActual.createdAt)
    );
  }

  function imprimirPostal() {
    if (!postalActual) return;

    const parrafos = dividirParrafos(postalActual.respuesta);
    const necesitaHojaMasGrande =
      postalActual.respuesta.length > 2200 || parrafos.length > 16;

    if (necesitaHojaMasGrande) {
      document.body.classList.add("print-legal-size");
    } else {
      document.body.classList.remove("print-legal-size");
    }

    const limpiar = () => {
      document.body.classList.remove("print-legal-size");
      window.removeEventListener("afterprint", limpiar);
    };
    window.addEventListener("afterprint", limpiar);
    window.print();
  }

  async function manejarEnvio(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    const nuevosErrores: ErroresCampo = {};
    if (!nombreLimpio) {
      nuevosErrores.nombre = "Por favor escribe tu nombre.";
    }
    if (!ciudadLimpia) {
      nuevosErrores.ciudad = "Por favor escribe tu ciudad.";
    }
    if (!cartaLimpia) {
      nuevosErrores.carta = "Por favor escribe tu carta para Santa.";
    } else if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      nuevosErrores.carta = `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`;
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErroresCampo(nuevosErrores);
      const primerCampoInvalido = nuevosErrores.nombre
        ? "nombre"
        : nuevosErrores.ciudad
          ? "ciudad"
          : "carta";
      document.getElementById(primerCampoInvalido)?.focus();
      return;
    }

    setErroresCampo({});
    setEnviando(true);
    setTabActiva("postal");
    requestAnimationFrame(() => desplazarAlBuzonEnMovil());

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: CartaReciente;
        respuesta?: string;
        error?: string;
      };

      const postalRecibida: CartaReciente | null =
        data.carta ??
        (typeof data.respuesta === "string" && data.respuesta.trim()
          ? {
              id: crypto.randomUUID(),
              nombre: nombreLimpio,
              ciudad: ciudadLimpia,
              respuesta: data.respuesta,
              createdAt: new Date().toISOString(),
            }
          : null);

      if (!res.ok || !postalRecibida) {
        setError(
          data.error ?? "No pudimos enviar tu carta. Inténtalo nuevamente."
        );
        return;
      }

      setPostalActual(postalRecibida);
      setCartasRecientes((prev) => [postalRecibida, ...prev].slice(0, 20));
      setCarta("");
      requestAnimationFrame(() => desplazarAlBuzonEnMovil());
    } catch {
      setError(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="print-root relative min-h-screen px-4 pt-8 pb-12 sm:px-6 lg:px-8">
      <NorthPoleBackground />
      <Snowfall />
      <div className="print-container relative z-10 mx-auto max-w-6xl">
        {/* Encabezado */}
        <header className="no-print mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d6e7f7]/45 bg-[#0c1a2e]/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#eef6ff] uppercase shadow-sm backdrop-blur-xs">
            <SnowflakeIcon className="h-3.5 w-3.5" />
            Servicio Postal del Polo Norte
            <SnowflakeIcon className="h-3.5 w-3.5" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#f7fbff] drop-shadow-[0_2px_10px_rgba(4,9,18,0.85)] sm:text-4xl lg:text-5xl">
            La Correspondencia de Santa
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#dce8f5] drop-shadow-[0_1px_6px_rgba(4,9,18,0.85)] sm:text-lg">
            Escribe tu carta navideña, envíala directo al taller de los elfos y
            recibe una postal firmada por Santa Claus.
          </p>
        </header>

        {/* Diseño en dos paneles */}
        <main className="print-grid grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="no-print lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#b5852b]/65 bg-[#fbf6ea]/90 p-6 shadow-[0_16px_38px_-14px_rgba(4,9,18,0.55)] ring-1 ring-[#6e1118]/10 backdrop-blur-[2px] sm:p-7">
              <div className="mb-5 flex items-center gap-3 border-b border-[#d9c7a3] pb-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#b5852b]/60 bg-[#6e1118] text-[#fdf8ec] shadow-xs"
                  aria-hidden="true"
                >
                  <EnvelopeIcon className="h-5 w-5" />
                </div>
                <div>
                  <h2
                    id="titulo-formulario"
                    className="font-serif text-xl font-bold text-[#1e1611]"
                  >
                    Escribe tu carta
                  </h2>
                  <p className="text-sm text-[#4f3f31]">
                    Completa tus datos para el envío postal
                  </p>
                </div>
              </div>

              <form onSubmit={manejarEnvio} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-1.5 block text-sm font-semibold text-[#1e1611]"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    maxLength={80}
                    value={nombre}
                    onChange={(e) => {
                      setNombre(e.target.value);
                      limpiarErrorCampo("nombre");
                    }}
                    aria-invalid={Boolean(erroresCampo.nombre)}
                    aria-describedby={
                      erroresCampo.nombre ? "error-nombre" : undefined
                    }
                    placeholder="Ej. Sofía Martínez"
                    className={`w-full rounded-xl border px-4 py-2.5 text-base text-[#1e1611] placeholder:text-[#786552] focus:ring-2 focus:outline-none ${
                      erroresCampo.nombre
                        ? "border-[#9e1b24] bg-[#fff5f5] focus:border-[#6e1118] focus:ring-[#9e1b24]/25"
                        : "border-[#c6b089] bg-[#fffdf8] focus:border-[#6e1118] focus:ring-[#b5852b]/35"
                    }`}
                  />
                  {erroresCampo.nombre && (
                    <p
                      id="error-nombre"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#8a121b]"
                    >
                      {erroresCampo.nombre}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ciudad"
                    className="mb-1.5 block text-sm font-semibold text-[#1e1611]"
                  >
                    Tu ciudad
                  </label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    required
                    maxLength={80}
                    value={ciudad}
                    onChange={(e) => {
                      setCiudad(e.target.value);
                      limpiarErrorCampo("ciudad");
                    }}
                    aria-invalid={Boolean(erroresCampo.ciudad)}
                    aria-describedby={
                      erroresCampo.ciudad ? "error-ciudad" : undefined
                    }
                    placeholder="Ej. Santiago, Madrid, Bogotá..."
                    className={`w-full rounded-xl border px-4 py-2.5 text-base text-[#1e1611] placeholder:text-[#786552] focus:ring-2 focus:outline-none ${
                      erroresCampo.ciudad
                        ? "border-[#9e1b24] bg-[#fff5f5] focus:border-[#6e1118] focus:ring-[#9e1b24]/25"
                        : "border-[#c6b089] bg-[#fffdf8] focus:border-[#6e1118] focus:ring-[#b5852b]/35"
                    }`}
                  />
                  {erroresCampo.ciudad && (
                    <p
                      id="error-ciudad"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#8a121b]"
                    >
                      {erroresCampo.ciudad}
                    </p>
                  )}
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="carta"
                      className="block text-sm font-semibold text-[#1e1611]"
                    >
                      Tu carta para Santa
                    </label>
                    <span
                      className={`text-xs font-semibold ${
                        carta.length >= MAX_CARTA_LENGTH
                          ? "text-[#6e1118]"
                          : "text-[#574535]"
                      }`}
                    >
                      {carta.length} / {MAX_CARTA_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="carta"
                    name="carta"
                    required
                    rows={5}
                    maxLength={MAX_CARTA_LENGTH}
                    value={carta}
                    onChange={(e) => {
                      setCarta(e.target.value);
                      limpiarErrorCampo("carta");
                    }}
                    aria-invalid={Boolean(erroresCampo.carta)}
                    aria-describedby={
                      erroresCampo.carta ? "error-carta" : undefined
                    }
                    placeholder="Cuéntale a Santa tus deseos, agradecimientos o cómo te portaste este año..."
                    className={`w-full resize-y rounded-xl border px-4 py-3 text-base leading-relaxed text-[#1e1611] placeholder:text-[#786552] focus:ring-2 focus:outline-none ${
                      erroresCampo.carta
                        ? "border-[#9e1b24] bg-[#fff5f5] focus:border-[#6e1118] focus:ring-[#9e1b24]/25"
                        : "border-[#c6b089] bg-[#fffdf8] focus:border-[#6e1118] focus:ring-[#b5852b]/35"
                    }`}
                  />
                  {erroresCampo.carta && (
                    <p
                      id="error-carta"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#8a121b]"
                    >
                      {erroresCampo.carta}
                    </p>
                  )}
                </div>

                {/* Chips de sugerencias rápidas */}
                <div>
                  <p className="mb-2 text-xs font-semibold tracking-wide text-[#4f3f31] uppercase">
                    Sugerencias rápidas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGERENCIAS_CARTA.map((sug) => (
                      <button
                        key={sug.etiqueta}
                        type="button"
                        onClick={() => seleccionarSugerencia(sug)}
                        className="cursor-pointer rounded-full border border-[#13382c]/40 bg-[#13382c]/10 px-3 py-1.5 text-xs font-semibold text-[#0e2a21] transition hover:border-[#b5852b] hover:bg-[#13382c] hover:text-[#fdf8ec] focus-visible:ring-2 focus-visible:ring-[#13382c] focus-visible:outline-none"
                      >
                        + {sug.etiqueta}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#6e1118]/40 bg-[#6e1118]/10 px-4 py-3 text-sm font-semibold text-[#5c0d13]"
                  >
                    {error}
                  </div>
                )}

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="submit"
                    disabled={enviando}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#b5852b]/70 bg-[#6e1118] px-5 py-3.5 text-base font-semibold text-[#fdf8ec] shadow-sm transition hover:bg-[#570c12] focus-visible:ring-2 focus-visible:ring-[#b5852b] focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    <SleighIcon className="h-5 w-5" />
                    {enviando
                      ? "Enviando al Polo Norte..."
                      : "Enviar carta al Polo Norte"}
                  </button>
                  <button
                    type="button"
                    onClick={limpiarFormulario}
                    disabled={enviando}
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#b5852b]/70 bg-[#fffdf8] px-4 py-3.5 text-sm font-semibold text-[#1e1611] shadow-xs transition hover:border-[#6e1118]/60 hover:bg-[#f4ead4] focus-visible:ring-2 focus-visible:ring-[#b5852b] focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <WriteNewIcon className="h-4 w-4 text-[#6e1118]" />
                    Escribir otra carta
                  </button>
                </div>
              </form>
            </div>
          </section>

          {/* Panel derecho: Buzón postal navideño */}
          <section
            ref={buzonRef}
            aria-labelledby="titulo-buzon"
            className="print-mailbox-section scroll-mt-4 lg:col-span-7"
          >
            <div className="print-mailbox-card flex h-full flex-col rounded-2xl border border-[#b5852b]/65 bg-[#fbf6ea]/90 p-6 shadow-[0_16px_38px_-14px_rgba(4,9,18,0.55)] ring-1 ring-[#13382c]/10 backdrop-blur-[2px] sm:p-7">
              <div className="no-print mb-5 flex flex-col gap-4 border-b border-[#d9c7a3] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#b5852b]/60 bg-[#13382c] text-[#fdf8ec] shadow-xs"
                    aria-hidden="true"
                  >
                    <ChristmasTreeIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2
                      id="titulo-buzon"
                      className="font-serif text-xl font-bold text-[#1e1611]"
                    >
                      Buzón Postal Navideño
                    </h2>
                    <p className="text-sm text-[#4f3f31]">
                      Correspondencia directa desde el Polo Norte
                    </p>
                  </div>
                </div>

                {/* Pestañas */}
                <div
                  role="tablist"
                  aria-label="Secciones del buzón"
                  className="inline-flex rounded-xl border border-[#c6b089]/70 bg-[#ede0c4] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabActiva === "postal"}
                    onClick={() => setTabActiva("postal")}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                      tabActiva === "postal"
                        ? "bg-[#6e1118] text-[#fdf8ec] shadow-xs"
                        : "text-[#3b2e23] hover:text-[#1e1611]"
                    }`}
                  >
                    Postal de Santa
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabActiva === "recientes"}
                    onClick={() => {
                      setTabActiva("recientes");
                      cargarRecientes();
                    }}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                      tabActiva === "recientes"
                        ? "bg-[#13382c] text-[#fdf8ec] shadow-xs"
                        : "text-[#3b2e23] hover:text-[#1e1611]"
                    }`}
                  >
                    Cartas recientes ({cartasRecientes.length})
                  </button>
                </div>
              </div>

              {/* Contenido de pestañas */}
              {tabActiva === "postal" ? (
                <div className="print-postcard-slot flex flex-1 flex-col justify-center">
                  {enviando ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#b5852b] bg-[#f4ead4] px-6 py-16 text-center">
                      <div
                        className="mb-4 flex h-14 w-14 animate-bounce items-center justify-center rounded-full border border-[#b5852b]/60 bg-[#6e1118]/12"
                        aria-hidden="true"
                      >
                        <ElfIcon className="h-8 w-8" />
                      </div>
                      <p className="font-serif text-xl font-bold text-[#6e1118]">
                        Los elfos están entregando tu carta...
                      </p>
                      <p className="mt-2 max-w-sm text-sm text-[#4f3f31]">
                        El trineo acaba de despegar rumbo al escritorio de
                        Santa Claus.
                      </p>
                    </div>
                  ) : postalActual ? (
                    <div key={postalActual.id} className="envelope-reveal">
                      <div className="envelope-overlay" aria-hidden="true">
                        <div className="envelope-shell">
                          <div className="envelope-pocket" />
                          <div className="envelope-flap" />
                          <div className="envelope-seal" />
                        </div>
                      </div>
                      <article className="envelope-letter stamp-postcard p-4 sm:p-5">
                      <div className="stamp-postcard-frame bg-[#fcf7eb] p-5 sm:p-7">
                        {/* Cabecera de la postal */}
                        <div className="stamp-postcard-header mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-[#dccaa6] pb-4">
                          <div>
                            <p className="text-xs font-bold tracking-widest text-[#13382c] uppercase">
                              Correo Aéreo • Polo Norte
                            </p>
                            <p className="mt-1 text-sm text-[#4f3f31]">
                              Para:{" "}
                              <strong className="text-[#1e1611]">
                                {postalActual.nombre}
                              </strong>{" "}
                              ({postalActual.ciudad})
                            </p>
                          </div>

                          {/* Sello postal */}
                          <div className="flex items-center gap-2 rounded-sm border-2 border-dashed border-[#6e1118] bg-[#6e1118]/8 px-3 py-2 text-center shadow-xs">
                            <SantaIcon className="h-7 w-7" />
                            <div className="text-left leading-tight">
                              <span className="block text-[10px] font-bold tracking-wider text-[#6e1118] uppercase">
                                Sello Oficial
                              </span>
                              <span className="block text-xs font-semibold text-[#1e1611]">
                                Polo Norte
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Cuerpo de la respuesta en tipografía manuscrita */}
                        <div className="stamp-postcard-body font-handwriting text-base leading-relaxed text-[#1e1611] sm:text-lg">
                          {dividirParrafos(postalActual.respuesta).map(
                            (parrafo, idx) => (
                              <p
                                key={idx}
                                className="stamp-postcard-paragraph mb-3 last:mb-0"
                              >
                                {parrafo}
                              </p>
                            )
                          )}
                        </div>

                        {/* Firma manuscrita */}
                        <p className="stamp-postcard-signature mt-4 font-handwriting text-xl font-bold text-[#6e1118] sm:text-2xl">
                          Santa Claus, Polo Norte
                        </p>

                        {/* Pie de la postal */}
                        <div className="stamp-postcard-footer mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#dccaa6] pt-4 text-xs text-[#574535]">
                          <span>
                            Matasellos: {formatearFecha(postalActual.createdAt)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#13382c]">
                            <CheckIcon className="h-3.5 w-3.5" />
                            Entregado por los elfos postales
                          </span>
                        </div>
                      </div>
                    </article>

                      {/* Botones de acción de la postal */}
                      <div className="no-print mt-4 flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={descargarPostal}
                          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#b5852b]/70 bg-[#13382c] px-4 py-2 text-xs font-semibold text-[#fdf8ec] shadow-xs transition hover:bg-[#0e2a21] focus-visible:ring-2 focus-visible:ring-[#b5852b] focus-visible:outline-none sm:text-sm"
                        >
                          <DownloadIcon className="h-4 w-4" />
                          Descargar imagen
                        </button>
                        <button
                          type="button"
                          onClick={imprimirPostal}
                          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#b5852b]/70 bg-[#6e1118] px-4 py-2 text-xs font-semibold text-[#fdf8ec] shadow-xs transition hover:bg-[#570c12] focus-visible:ring-2 focus-visible:ring-[#b5852b] focus-visible:outline-none sm:text-sm"
                        >
                          <PrinterIcon className="h-4 w-4" />
                          Imprimir
                        </button>
                        <button
                          type="button"
                          onClick={copiarTextoPostal}
                          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#b5852b]/70 bg-[#fffdf8] px-4 py-2 text-xs font-semibold text-[#1e1611] shadow-xs transition hover:border-[#6e1118]/60 hover:bg-[#f4ead4] focus-visible:ring-2 focus-visible:ring-[#b5852b] focus-visible:outline-none sm:text-sm"
                        >
                          {copiado ? (
                            <>
                              <CheckIcon className="h-4 w-4 text-[#13382c]" />
                              ¡Texto copiado!
                            </>
                          ) : (
                            <>
                              <CopyIcon className="h-4 w-4 text-[#6e1118]" />
                              Copiar texto
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#b5852b]/80 bg-[#f4ead4]/80 px-6 py-16 text-center">
                      <div
                        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#b5852b]/50 bg-[#13382c]/10"
                        aria-hidden="true"
                      >
                        <MailboxIcon className="h-8 w-8" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#1e1611]">
                        Tu postal aparecerá aquí
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4f3f31]">
                        Completa el formulario de la izquierda y presiona{" "}
                        <strong className="text-[#6e1118]">
                          &ldquo;Enviar carta al Polo Norte&rdquo;
                        </strong>{" "}
                        para recibir la respuesta personalizada de Santa.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="no-print recent-letters-scroll max-h-[420px] flex-1 space-y-3 overflow-y-auto pr-1.5 sm:max-h-[460px] lg:max-h-[480px]">
                  {cargandoRecientes ? (
                    <p className="py-10 text-center text-sm text-[#4f3f31]">
                      Revisando el archivo del buzón...
                    </p>
                  ) : cartasRecientes.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#b5852b]/80 bg-[#f4ead4]/80 px-6 py-12 text-center">
                      <p className="font-serif text-lg font-semibold text-[#1e1611]">
                        Aún no hay cartas recientes
                      </p>
                      <p className="mt-1 text-sm text-[#4f3f31]">
                        ¡Sé la primera persona en enviar una carta al Polo Norte!
                      </p>
                    </div>
                  ) : (
                    cartasRecientes.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-xl border border-[#d6c29b] bg-[#fcf8ee] p-4 transition hover:border-[#b5852b]"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-[#1e1611]">
                              {item.nombre}{" "}
                              <span className="font-normal text-[#4f3f31]">
                                desde {item.ciudad}
                              </span>
                            </h3>
                            <p className="text-xs text-[#574535]">
                              {formatearFecha(item.createdAt)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setPostalActual(item);
                              setTabActiva("postal");
                              requestAnimationFrame(() =>
                                desplazarAlBuzonEnMovil()
                              );
                            }}
                            className="cursor-pointer rounded-lg border border-[#b5852b] bg-[#fbf6ea] px-3 py-1.5 text-xs font-semibold text-[#6e1118] transition hover:bg-[#6e1118] hover:text-[#fdf8ec]"
                          >
                            Ver postal
                          </button>
                        </div>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#2f251c]">
                          {item.respuesta}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              )}
            </div>
          </section>
        </main>

        {/* Pie de página */}
        <footer className="no-print mt-10 border-t border-[#d6e7f7]/25 pt-5 text-center">
          <div className="mx-auto inline-flex max-w-3xl flex-col items-center gap-1 rounded-2xl border border-[#d6e7f7]/20 bg-[#081322]/65 px-5 py-3 text-xs leading-relaxed text-[#dce8f5] shadow-xs backdrop-blur-xs sm:flex-row sm:gap-3">
            <span className="font-semibold text-[#f7fbff]">
              Hecho con Código Facilito
            </span>
            <span className="hidden text-[#8fb2cf] sm:inline" aria-hidden="true">
              •
            </span>
            <p>
              Aviso de privacidad: las cartas enviadas aparecen en{" "}
              <strong className="text-[#f7fbff]">
                &ldquo;Cartas recientes&rdquo;
              </strong>{" "}
              y son visibles para otros visitantes.
            </p>
          </div>
        </footer>
      </div>

      {/* Ventana emergente obligatoria antes de sobrescribir con una sugerencia rápida */}
      {sugerenciaPendiente && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#050a14]/75 p-4 backdrop-blur-xs"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="titulo-modal-sugerencia"
          aria-describedby="descripcion-modal-sugerencia"
        >
          <div className="w-full max-w-md rounded-2xl border-2 border-[#b5852b] bg-[#fbf6ea] p-6 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] ring-1 ring-[#6e1118]/20">
            <h2
              id="titulo-modal-sugerencia"
              className="font-serif text-xl font-bold text-[#6e1118]"
            >
              ¿Reemplazar tu mensaje actual?
            </h2>
            <p
              id="descripcion-modal-sugerencia"
              className="mt-2.5 text-sm leading-relaxed text-[#2f251c]"
            >
              Ya tienes un texto escrito en tu carta. Si aplicas la sugerencia{" "}
              <strong>&ldquo;{sugerenciaPendiente.etiqueta}&rdquo;</strong>, se
              perderá tu mensaje original.
            </p>
            <p className="mt-2 text-xs font-medium text-[#5c3d09]">
              Elige una opción para continuar:
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSugerenciaPendiente(null)}
                className="cursor-pointer rounded-xl border border-[#c6b089] bg-[#fffdf8] px-4 py-2.5 text-sm font-semibold text-[#1e1611] transition hover:border-[#6e1118]/50 hover:bg-[#f4ead4] focus-visible:ring-2 focus-visible:ring-[#b5852b] focus-visible:outline-none"
              >
                Seguir con mi mensaje
              </button>
              <button
                type="button"
                onClick={() => aplicarSugerencia(sugerenciaPendiente.texto)}
                className="cursor-pointer rounded-xl border border-[#b5852b]/70 bg-[#6e1118] px-4 py-2.5 text-sm font-semibold text-[#fdf8ec] shadow-xs transition hover:bg-[#570c12] focus-visible:ring-2 focus-visible:ring-[#b5852b] focus-visible:outline-none"
              >
                Reemplazar mensaje
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
