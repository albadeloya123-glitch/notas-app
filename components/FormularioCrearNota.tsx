"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { crearNotaAction } from "@/app/notas/actions";

export function FormularioCrearNota() {
  const [estado, accion, pendiente] = useActionState(crearNotaAction, {
    error: null,
  });
  const [latitud, setLatitud] = useState<number | null>(null);
  const [longitud, setLongitud] = useState<number | null>(null);
  const [cargandoGeo, setCargandoGeo] = useState(false);
  const [errorGeo, setErrorGeo] = useState<string | null>(null);

  function obtenerUbicacion() {
    if (!navigator.geolocation) {
      setErrorGeo("Tu navegador no soporta geolocalización.");
      return;
    }

    setCargandoGeo(true);
    setErrorGeo(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitud(pos.coords.latitude);
        setLongitud(pos.coords.longitude);
        setCargandoGeo(false);
      },
      () => {
        setErrorGeo("No se pudo obtener tu ubicación. Revisa los permisos.");
        setCargandoGeo(false);
      }
    );
  }

  return (
    <form action={accion} className="mt-4 flex max-w-xl flex-col gap-4">
      {estado.error && (
        <p
          role="alert"
          className="rounded border border-red-500 p-3 text-red-500"
        >
          {estado.error}
        </p>
      )}
      <input
        name="titulo"
        required
        maxLength={255}
        placeholder="Título"
        className="rounded border p-2"
      />
      <textarea
        name="contenido"
        required
        rows={5}
        placeholder="Contenido"
        className="rounded border p-2"
      />

      <input type="hidden" name="latitud" value={latitud ?? ""} />
      <input type="hidden" name="longitud" value={longitud ?? ""} />

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={obtenerUbicacion}
          disabled={cargandoGeo}
          className="self-start rounded border px-4 py-2 hover:bg-zinc-100 disabled:opacity-50 dark:hover:bg-zinc-800"
        >
          {cargandoGeo ? "Obteniendo ubicación..." : "Agregar mi ubicación 📍"}
        </button>

        {latitud !== null && longitud !== null && (
          <p className="text-sm text-green-600 dark:text-green-400">
            Ubicación guardada: {latitud.toFixed(5)}, {longitud.toFixed(5)}
          </p>
        )}
        {errorGeo && <p className="text-sm text-red-500">{errorGeo}</p>}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Guardando..." : "Guardar"}
        </button>
        <Link
          href="/notas"
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}