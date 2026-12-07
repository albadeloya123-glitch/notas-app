"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function BuscadorNotas() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [texto, setTexto] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    const temporizador = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      const limpio = texto.trim();

      if (limpio) {
        params.set("q", limpio);
      } else {
        params.delete("q");
      }

      const query = params.toString();
      const nuevaUrl = query ? `${pathname}?${query}` : pathname;
      router.replace(nuevaUrl);
    }, 300);

    return () => clearTimeout(temporizador);
  }, [texto, pathname, router, searchParams]);

  return (
    <input
      type="search"
      value={texto}
      onChange={(e) => setTexto(e.target.value)}
      placeholder="Buscar notas..."
      className="w-full max-w-sm rounded border px-3 py-2"
    />
  );
}