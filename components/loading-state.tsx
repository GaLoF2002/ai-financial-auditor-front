"use client";

import { Loader2, Sparkles, FileSearch } from "lucide-react";

export function LoadingState() {
  return (
    <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
      <div className="flex flex-col items-center justify-center gap-6 text-center">
        <div className="relative">
          <div className="rounded-full bg-primary/10 p-6">
            <FileSearch className="h-10 w-10 text-primary" />
          </div>
          <div className="absolute -right-1 -top-1 rounded-full bg-accent p-2 animate-bounce">
            <Sparkles className="h-4 w-4 text-accent-foreground" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <p className="text-lg font-semibold text-foreground">
              Analizando documento con IA y Python...
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Procesando factura y validando cálculos matemáticos
          </p>
        </div>

        <div className="w-full max-w-xs">
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-pulse w-2/3" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Extrayendo datos
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Validando IVA
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Verificando totales
          </span>
        </div>
      </div>
    </div>
  );
}
