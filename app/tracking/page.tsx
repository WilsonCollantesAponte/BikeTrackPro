"use client"

import { useState } from "react"
import Link from "next/link"
import { BikeIcon, SearchIcon } from "@/components/icons"
import { mockOrders } from "@/lib/mock-data"
import { TrackingResult } from "@/components/tracking/tracking-result"

export default function TrackingPage() {
  const [trackingCode, setTrackingCode] = useState("")
  const [searchResult, setSearchResult] = useState<(typeof mockOrders)[0] | null>(null)
  const [error, setError] = useState("")
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = () => {
    setIsSearching(true)
    setError("")

    // Simulate API delay
    setTimeout(() => {
      const order = mockOrders.find((o) => o.trackingCode.toLowerCase() === trackingCode.toLowerCase())

      if (order) {
        setSearchResult(order)
        setError("")
      } else {
        setSearchResult(null)
        setError("No encontramos ninguna orden con ese código. Verifica e intenta de nuevo.")
      }
      setIsSearching(false)
    }, 800)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <BikeIcon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">BikeTrack Pro</h1>
                <p className="text-xs text-muted-foreground">Portal de Seguimiento</p>
              </div>
            </Link>
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Acceso Taller
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary mb-6">
            <BikeIcon className="w-4 h-4" />
            Seguimiento en Tiempo Real
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Consulta el estado de tu bicicleta
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
            Ingresa tu código de seguimiento para ver el progreso del servicio de tu bicicleta en tiempo real
          </p>

          {/* Search Box */}
          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="BT-2024-0001"
                  className="w-full px-4 py-3 bg-card border border-border rounded-xl text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={!trackingCode || isSearching}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
              >
                {isSearching ? (
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <>
                    <SearchIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">Buscar</span>
                  </>
                )}
              </button>
            </div>

            {error && <p className="mt-4 text-sm text-destructive bg-destructive/10 px-4 py-2 rounded-lg">{error}</p>}
          </div>

          {/* Demo codes hint */}
          <div className="mt-6 text-sm text-muted-foreground">
            <p className="mb-2">Códigos de ejemplo para probar:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["BT-2024-0001", "BT-2024-0002", "BT-2024-0003"].map((code) => (
                <button
                  key={code}
                  onClick={() => setTrackingCode(code)}
                  className="px-3 py-1 bg-muted hover:bg-muted/80 rounded-lg font-mono text-xs transition-colors"
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search Result */}
      {searchResult && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
          <TrackingResult order={searchResult} />
        </section>
      )}

      {/* Features */}
      {!searchResult && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Actualización en Tiempo Real",
                description: "Recibe notificaciones cuando el estado de tu servicio cambie",
              },
              {
                title: "Detalle Completo",
                description: "Conoce el diagnóstico, servicios realizados y costos",
              },
              {
                title: "Historial de Servicios",
                description: "Accede al historial completo de mantenimientos de tu bici",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
