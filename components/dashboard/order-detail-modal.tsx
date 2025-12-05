"use client"

import { type BikeOrder, statusConfig } from "@/lib/mock-data"
import { StatusTracker } from "@/components/status-tracker"
import {
  XIcon,
  UserIcon,
  PhoneIcon,
  MailIcon,
  BikeIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@/components/icons"

interface OrderDetailModalProps {
  order: BikeOrder
  onClose: () => void
}

export function OrderDetailModal({ order, onClose }: OrderDetailModalProps) {
  const completedServices = order.services.filter((s) => s.completed).length
  const totalServices = order.services.length

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-bold text-foreground">Orden {order.trackingCode}</h2>
            <p className="text-sm text-muted-foreground">
              Ingresado el {new Date(order.entryDate).toLocaleDateString("es-PE", { dateStyle: "long" })}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <XIcon className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)] space-y-6">
          {/* Status Tracker */}
          <div className="bg-muted/50 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
              Estado del Servicio
            </h3>
            <StatusTracker currentStatus={order.status} />
            <div className="mt-4 text-center">
              <span
                className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${statusConfig[order.status].color} text-white`}
              >
                {statusConfig[order.status].label}
              </span>
              <p className="text-sm text-muted-foreground mt-2">{statusConfig[order.status].description}</p>
            </div>
          </div>

          {/* Client & Bike Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-muted/50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider flex items-center gap-2">
                <UserIcon className="w-4 h-4" /> Cliente
              </h3>
              <div className="space-y-2">
                <p className="font-medium text-foreground">{order.clientName}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <PhoneIcon className="w-4 h-4" /> {order.clientPhone}
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <MailIcon className="w-4 h-4" /> {order.clientEmail}
                </p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider flex items-center gap-2">
                <BikeIcon className="w-4 h-4" /> Bicicleta
              </h3>
              <div className="space-y-2">
                <p className="font-medium text-foreground">
                  {order.bikeBrand} {order.bikeModel}
                </p>
                <p className="text-sm text-muted-foreground">Color: {order.bikeColor}</p>
                <p className="text-sm text-muted-foreground font-mono">S/N: {order.bikeSerial}</p>
              </div>
            </div>
          </div>

          {/* Diagnosis */}
          {order.diagnosis && (
            <div className="bg-muted/50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Diagnóstico</h3>
              <p className="text-foreground">{order.diagnosis}</p>
            </div>
          )}

          {/* Services */}
          {order.services.length > 0 && (
            <div className="bg-muted/50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Servicios ({completedServices}/{totalServices})
                </h3>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${(completedServices / totalServices) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {Math.round((completedServices / totalServices) * 100)}%
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                {order.services.map((service) => (
                  <div
                    key={service.id}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      service.completed ? "bg-primary/10 border-primary/30" : "bg-background border-border"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {service.completed ? (
                        <CheckCircleIcon className="w-5 h-5 text-primary" />
                      ) : (
                        <ClockIcon className="w-5 h-5 text-muted-foreground" />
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
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarIcon className="w-4 h-4" />
              Fecha estimada: {new Date(order.estimatedDate).toLocaleDateString("es-PE", { dateStyle: "long" })}
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-2xl font-bold text-primary">S/. {order.totalCost}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
