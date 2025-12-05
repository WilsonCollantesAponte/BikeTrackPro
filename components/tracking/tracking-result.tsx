"use client"

import { type BikeOrder, statusConfig } from "@/lib/mock-data"
import { StatusTracker } from "@/components/status-tracker"
import { BikeIcon, CalendarIcon, CheckCircleIcon, ClockIcon, PhoneIcon, AlertCircleIcon } from "@/components/icons"

interface TrackingResultProps {
  order: BikeOrder
}

export function TrackingResult({ order }: TrackingResultProps) {
  const completedServices = order.services.filter((s) => s.completed).length
  const totalServices = order.services.length
  const progress = totalServices > 0 ? Math.round((completedServices / totalServices) * 100) : 0

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Card */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-primary/20 to-primary/5 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Orden de Servicio</p>
              <h2 className="text-2xl font-bold text-foreground font-mono">{order.trackingCode}</h2>
            </div>
            <span
              className={`inline-flex self-start items-center px-4 py-2 rounded-full text-sm font-semibold ${statusConfig[order.status].color} text-white`}
            >
              {statusConfig[order.status].label}
            </span>
          </div>
        </div>

        {/* Status Message */}
        <div className="p-6 border-b border-border bg-muted/30">
          <div className="flex items-start gap-4">
            {order.status === "ready" ? (
              <div className="p-3 bg-success/20 rounded-full">
                <CheckCircleIcon className="w-6 h-6 text-success" />
              </div>
            ) : order.status === "waiting_approval" ? (
              <div className="p-3 bg-warning/20 rounded-full">
                <AlertCircleIcon className="w-6 h-6 text-warning" />
              </div>
            ) : (
              <div className="p-3 bg-primary/20 rounded-full">
                <ClockIcon className="w-6 h-6 text-primary" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-foreground text-lg">{statusConfig[order.status].description}</h3>
              <p className="text-muted-foreground mt-1">
                {order.status === "ready"
                  ? "Puedes pasar a recoger tu bicicleta en horario de atención."
                  : order.status === "waiting_approval"
                    ? "Te hemos enviado el presupuesto. Por favor confirma para continuar."
                    : "Estamos trabajando en tu bicicleta. Te notificaremos cuando haya cambios."}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="p-6">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
            Progreso del Servicio
          </h3>
          <StatusTracker currentStatus={order.status} />
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BikeIcon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Tu Bicicleta</h3>
          </div>
          <div className="space-y-2 text-sm">
            <p className="text-foreground font-medium">
              {order.bikeBrand} {order.bikeModel}
            </p>
            <p className="text-muted-foreground">Color: {order.bikeColor}</p>
            <p className="text-muted-foreground font-mono text-xs">S/N: {order.bikeSerial}</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <CalendarIcon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Fechas</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Ingreso:</span>
              <span className="text-foreground">{new Date(order.entryDate).toLocaleDateString("es-PE")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Entrega estimada:</span>
              <span className="text-foreground font-medium">
                {new Date(order.estimatedDate).toLocaleDateString("es-PE")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnosis */}
      {order.diagnosis && (
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-3">Diagnóstico</h3>
          <p className="text-muted-foreground">{order.diagnosis}</p>
        </div>
      )}

      {/* Services */}
      {order.services.length > 0 && (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Servicios</h3>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
                </div>
                <span className="text-sm font-medium text-primary">{progress}%</span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-border">
            {order.services.map((service) => (
              <div
                key={service.id}
                className={`flex items-center justify-between p-4 ${service.completed ? "bg-primary/5" : ""}`}
              >
                <div className="flex items-center gap-3">
                  {service.completed ? (
                    <CheckCircleIcon className="w-5 h-5 text-primary flex-shrink-0" />
                  ) : (
                    <ClockIcon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                  <div>
                    <p className={`font-medium ${service.completed ? "text-primary" : "text-foreground"}`}>
                      {service.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{service.description}</p>
                  </div>
                </div>
                <span className="font-semibold text-foreground">S/. {service.cost}</span>
              </div>
            ))}
          </div>

          <div className="p-5 bg-muted/30 flex items-center justify-between">
            <span className="font-semibold text-foreground">Total</span>
            <span className="text-2xl font-bold text-primary">S/. {order.totalCost}</span>
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-semibold text-foreground mb-1">¿Tienes preguntas?</h3>
            <p className="text-sm text-muted-foreground">Contáctanos para más información sobre tu servicio</p>
          </div>
          <a
            href="tel:+51999888777"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
          >
            <PhoneIcon className="w-5 h-5" />
            Llamar al Taller
          </a>
        </div>
      </div>
    </div>
  )
}
