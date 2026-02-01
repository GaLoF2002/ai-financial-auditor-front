"use client";

import { useState, useCallback } from "react";
import axios from "axios"; // Importamos Axios para la conexión real
import { FileCheck2, Shield, Zap, Brain, AlertCircle } from "lucide-react";
import { UploadZone } from "@/components/upload-zone";
import { LoadingState } from "@/components/loading-state";
import { ResultCard, AuditResult } from "@/components/result-card";

// Definimos los estados posibles de la App
type AppState = "idle" | "loading" | "result" | "error";

export default function Home() {
    const [appState, setAppState] = useState<AppState>("idle");
    // Flexibilizamos el tipo de resultado para evitar errores de TypeScript
    const [result, setResult] = useState<any>(null);
    const [errorMessage, setErrorMessage] = useState("");

    // ⚠️ TU URL DE PRODUCCIÓN DE N8N
    const WEBHOOK_URL = "https://n8n.gejsolutions.com/webhook/auditor-ia";

    const handleFileSelect = useCallback(async (file: File) => {
        setAppState("loading");
        setErrorMessage("");

        const formData = new FormData();
        formData.append('data', file); // 'data' es la clave que espera tu n8n

        try {
            // 🚀 Enviamos el archivo al cerebro (n8n)
            const response = await axios.post(WEBHOOK_URL, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            // --- 🧠 ZONA DE CORRECCIÓN (EL CEREBRO NUEVO) ---
            console.log("🔥 Respuesta Cruda de n8n:", response.data);

            const rawData = response.data;

            // 1. DESEMPAQUETADO: Si n8n envía un Array [...], sacamos el primer ítem.
            const raw = Array.isArray(rawData) ? rawData[0] : rawData;

            // 2. NORMALIZACIÓN: Aseguramos que los datos vengan limpios
            const dataAdaptada = {
                // Si el status es APROBADO, asumimos que es factura (aunque falte la variable es_factura)
                es_factura: raw.es_factura === true || raw.status === "APROBADO" || raw.estado === "APROBADO",

                status: raw.status || raw.estado || "PROCESADO",
                mensaje: raw.mensaje,

                nombre_proveedor: raw.nombre_proveedor || raw.proveedor || "Desconocido",
                ruc_proveedor: raw.ruc_proveedor || raw.ruc || "---",

                // Convertimos a número para evitar errores con .toFixed()
                total: Number(raw.total) || Number(raw.calculo_interno) || 0,
                subtotal: Number(raw.subtotal) || 0,
                iva: Number(raw.iva) || 0,

                categoria_gasto: raw.categoria_gasto || "Gasto General"
            };

            // Guardamos la respuesta ya limpia y procesada
            setResult(dataAdaptada);
            setAppState("result");

        } catch (error) {
            console.error("Error de conexión:", error);
            setErrorMessage("No pudimos conectar con el servidor de auditoría. Por favor, verifica que n8n esté activo o intenta más tarde.");
            setAppState("error");
        }
    }, []);

    const handleReset = useCallback(() => {
        setAppState("idle");
        setResult(null);
        setErrorMessage("");
    }, []);

    return (
        <main className="min-h-screen bg-background font-sans">
            {/* Hero Section (Encabezado) */}
            <section className="relative overflow-hidden border-b border-border bg-card">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />

                <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                    <div className="text-center space-y-6">
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 border border-blue-100 shadow-sm">
                            <Brain className="h-4 w-4" />
                            Potenciado por Inteligencia Artificial y N8N
                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                            AI Financial Auditor
                        </h1>

                        <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl text-pretty leading-relaxed">
                            Auditoría contable autónoma.
                            Sube tu documento y deja que la IA valide facturas, extraiga datos fiscales y verifique cálculos matemáticos en segundos.
                        </p>

                        {/* Features (Características) */}
                        <div className="flex flex-wrap items-center justify-center gap-6 pt-6">
                            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-white/50 px-3 py-1 rounded-lg border border-transparent hover:border-border transition-colors">
                                <FileCheck2 className="h-4 w-4 text-blue-600" />
                                Extracción OCR
                            </div>
                            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-white/50 px-3 py-1 rounded-lg border border-transparent hover:border-border transition-colors">
                                <Shield className="h-4 w-4 text-green-600" />
                                Validación Fiscal
                            </div>
                            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-white/50 px-3 py-1 rounded-lg border border-transparent hover:border-border transition-colors">
                                <Zap className="h-4 w-4 text-amber-500" />
                                Auditoría en Tiempo Real
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content (Cuerpo Principal) */}
            <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="space-y-8">

                    {/* Estado: Esperando archivo */}
                    {appState === "idle" && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="text-center space-y-2">
                                <h2 className="text-2xl font-semibold text-foreground tracking-tight">
                                    Comenzar Nueva Auditoría
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Formatos soportados: PDF, JPG, PNG, JPEG
                                </p>
                            </div>
                            <UploadZone onFileSelect={handleFileSelect} isLoading={false} />
                        </div>
                    )}

                    {/* Estado: Cargando (Analizando) */}
                    {appState === "loading" && <LoadingState />}

                    {/* Estado: Error de Conexión */}
                    {appState === "error" && (
                        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center animate-in fade-in zoom-in-95">
                            <div className="flex justify-center mb-4">
                                <AlertCircle className="h-10 w-10 text-red-500" />
                            </div>
                            <h3 className="text-lg font-bold text-red-800 mb-2">Error de Conexión</h3>
                            <p className="text-red-600 mb-6">{errorMessage}</p>
                            <button
                                onClick={handleReset}
                                className="px-6 py-2 bg-white border border-red-200 text-red-700 font-semibold rounded-lg hover:bg-red-100 transition-colors shadow-sm"
                            >
                                Intentar de nuevo
                            </button>
                        </div>
                    )}

                    {/* Estado: Resultado Final */}
                    {appState === "result" && result && (
                        <ResultCard result={result} onReset={handleReset} />
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border bg-card mt-auto">
                <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
                    <p className="text-center text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} <strong>GEJ Solutions</strong>. Todos los derechos reservados.
                        <br />
                        <span className="text-xs opacity-70">Sistema de Auditoría Autónomo v1.0</span>
                    </p>
                </div>
            </footer>
        </main>
    );
}