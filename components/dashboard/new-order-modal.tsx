"use client"

import { useState } from "react"
import { XIcon, BikeIcon, UserIcon, ClipboardIcon } from "@/components/icons"

interface NewOrderModalProps {
  onClose: () => void
}

export function NewOrderModal({ onClose }: NewOrderModalProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    bikeBrand: "",
    bikeModel: "",
    bikeColor: "",
    bikeSerial: "",
    initialNotes: "",
  })

  const handleSubmit = () => {
    // Demo: just close the modal
    alert("¡Orden creada exitosamente! (Demo)")
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Nueva Orden de Servicio</h2>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <XIcon className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 p-4 bg-muted/30">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                step === s
                  ? "bg-primary text-primary-foreground"
                  : step > s
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {s === 1 && <UserIcon className="w-4 h-4" />}
              {s === 2 && <BikeIcon className="w-4 h-4" />}
              {s === 3 && <ClipboardIcon className="w-4 h-4" />}
              {s === 1 ? "Cliente" : s === 2 ? "Bicicleta" : "Detalles"}
            </div>
          ))}
        </div>

        <div className="p-6 space-y-4">
          {step === 1 && (
            <>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Nombre del Cliente</label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Juan Pérez"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Teléfono</label>
                <input
                  type="tel"
                  value={formData.clientPhone}
                  onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="+51 999 888 777"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="cliente@email.com"
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Marca</label>
                  <input
                    type="text"
                    value={formData.bikeBrand}
                    onChange={(e) => setFormData({ ...formData, bikeBrand: e.target.value })}
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Trek"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Modelo</label>
                  <input
                    type="text"
                    value={formData.bikeModel}
                    onChange={(e) => setFormData({ ...formData, bikeModel: e.target.value })}
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Marlin 7"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Color</label>
                <input
                  type="text"
                  value={formData.bikeColor}
                  onChange={(e) => setFormData({ ...formData, bikeColor: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Azul Metálico"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Número de Serie</label>
                <input
                  type="text"
                  value={formData.bikeSerial}
                  onChange={(e) => setFormData({ ...formData, bikeSerial: e.target.value })}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                  placeholder="TRK2024MTB001"
                />
              </div>
            </>
          )}

          {step === 3 && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Notas Iniciales / Problema Reportado
              </label>
              <textarea
                value={formData.initialNotes}
                onChange={(e) => setFormData({ ...formData, initialNotes: e.target.value })}
                className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={5}
                placeholder="Describe el problema o motivo de ingreso..."
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-6 border-t border-border">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Atrás
          </button>
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Siguiente
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Crear Orden
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
