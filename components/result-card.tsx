"use client";

import {
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Building2,
    Hash,
    Receipt,
    Calculator,
    Tag,
    RefreshCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// 1. Hacemos la interfaz flexible para que acepte los datos de n8n viejo y nuevo
export interface AuditResult {
    status?: string;
    estado?: string; // Para compatibilidad
    es_factura?: boolean;
    categoria_gasto?: string;
    nombre_proveedor?: string;
    proveedor?: string; // Para compatibilidad
    ruc_proveedor?: string;
    ruc?: string;       // Para compatibilidad
    subtotal?: number;
    iva?: number;
    total?: number;
    mensaje?: string;
}

interface ResultCardProps {
    result: AuditResult; // Quitamos la unión estricta para facilitar el manejo
    onReset: () => void;
}

export function ResultCard({ result, onReset }: ResultCardProps) {

    // 🧠 LÓGICA INTELIGENTE:
    // Definimos el estado real buscando en 'status' (nuevo) o 'estado' (viejo)
    const statusReal = result.status || result.estado || "PROCESADO";
    const isApproved = statusReal === "APROBADO";

    // El documento es válido SI tiene es_factura=true O SI el estado es APROBADO/RECHAZADO
    // Esto evita el error cuando n8n olvida mandar 'es_factura'
    const esDocumentoValido = result.es_factura === true || isApproved || statusReal === "RECHAZADO";

    // Estado C: Error / No es factura
    if (!esDocumentoValido) {
        return (
            <div className="rounded-xl border-2 border-destructive/30 bg-destructive/5 p-6 shadow-sm">
                <div className="flex flex-col items-center gap-4 text-center">
                    <div className="rounded-full bg-destructive/10 p-4">
                        <AlertTriangle className="h-10 w-10 text-destructive" />
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-xl font-bold text-destructive">
                            Documento No Válido
                        </h3>
                        <p className="text-sm text-muted-foreground max-w-md">
                            {result.mensaje || "El archivo no parece ser una factura válida."}
                        </p>
                    </div>

                    <Button
                        onClick={onReset}
                        variant="outline"
                        className="mt-4 bg-transparent border-destructive/20 hover:bg-destructive/10 hover:text-destructive"
                    >
                        <RefreshCcw className="mr-2 h-4 w-4" />
                        Analizar otro documento
                    </Button>
                </div>
            </div>
        );
    }

    // Normalizamos los datos para evitar errores de undefined
    const proveedor = result.nombre_proveedor || result.proveedor || "Desconocido";
    const ruc = result.ruc_proveedor || result.ruc || "---";
    const subtotal = result.subtotal || 0;
    const iva = result.iva || 0;
    const total = result.total || 0;
    const categoria = result.categoria_gasto || "General";

    return (
        <div
            className={cn(
                "rounded-xl border-2 p-6 shadow-sm transition-all animate-in fade-in slide-in-from-bottom-4 duration-500",
                isApproved
                    ? "border-green-200 bg-green-50/30" // Usamos colores tailwind directos por si success/destructive no están definidos
                    : "border-red-200 bg-red-50/30"
            )}
        >
            <div className="space-y-6">
                {/* Header con Badge */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                        {isApproved ? (
                            <div className="rounded-full bg-green-100 p-2">
                                <CheckCircle2 className="h-6 w-6 text-green-600" />
                            </div>
                        ) : (
                            <div className="rounded-full bg-red-100 p-2">
                                <XCircle className="h-6 w-6 text-red-600" />
                            </div>
                        )}
                        <span
                            className={cn(
                                "inline-flex items-center rounded-full px-4 py-1.5 text-sm font-bold shadow-sm",
                                isApproved
                                    ? "bg-green-100 text-green-700 border border-green-200"
                                    : "bg-red-100 text-red-700 border border-red-200"
                            )}
                        >
              {statusReal}
            </span>
                    </div>

                    {/* Categoría del Gasto */}
                    <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        <span className="inline-flex items-center rounded-lg bg-white border px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
              {categoria}
            </span>
                    </div>
                </div>

                {/* Datos de la factura */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="flex items-start gap-3 rounded-lg bg-white border border-slate-200 p-4 shadow-sm">
                        <Building2 className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">
                                Proveedor
                            </p>
                            <p className="text-sm font-semibold text-slate-900 mt-0.5">
                                {proveedor}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg bg-white border border-slate-200 p-4 shadow-sm">
                        <Hash className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">
                                RUC
                            </p>
                            <p className="text-sm font-semibold text-slate-900 font-mono mt-0.5">
                                {ruc}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg bg-white border border-slate-200 p-4 sm:col-span-2 lg:col-span-1 shadow-sm">
                        <Receipt className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div className="flex-1">
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">
                                Desglose
                            </p>
                            <div className="mt-2 space-y-1.5">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Subtotal</span>
                                    <span className="font-medium text-slate-900">
                    ${subtotal.toFixed(2)}
                  </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">IVA</span>
                                    <span className="font-medium text-slate-900">
                    ${iva.toFixed(2)}
                  </span>
                                </div>
                                <div className="border-t border-slate-100 pt-1.5 flex justify-between text-sm">
                                    <span className="font-bold text-slate-900">Total</span>
                                    <span className="font-bold text-blue-600 text-lg">
                    ${total.toFixed(2)}
                  </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mensaje de validación */}
                <div
                    className={cn(
                        "flex items-start gap-3 rounded-lg p-4 border",
                        isApproved
                            ? "bg-green-50 border-green-200 text-green-800"
                            : "bg-red-50 border-red-200 text-red-800"
                    )}
                >
                    <Calculator
                        className={cn(
                            "h-5 w-5 mt-0.5 flex-shrink-0",
                            isApproved ? "text-green-600" : "text-red-600"
                        )}
                    />
                    <div>
                        <p className="text-sm font-bold">
                            {isApproved ? "Validación exitosa" : "Error de validación"}
                        </p>
                        <p className="text-sm mt-0.5 opacity-90 leading-relaxed">
                            {result.mensaje}
                        </p>
                    </div>
                </div>

                {/* Botón de reset */}
                <div className="flex justify-center pt-2">
                    <Button onClick={onReset} variant="outline" className="hover:bg-slate-100">
                        <RefreshCcw className="mr-2 h-4 w-4" />
                        Analizar otro documento
                    </Button>
                </div>
            </div>
        </div>
    );
}