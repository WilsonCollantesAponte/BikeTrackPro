"use client"

import { useState } from "react"
import Link from "next/link"
import { BikeIcon, PlusIcon, SettingsIcon, MenuIcon, XIcon } from "@/components/icons"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { OrdersTable } from "@/components/dashboard/orders-table"
import { NewOrderModal } from "@/components/dashboard/new-order-modal"

export default function DashboardPage() {
  const [showNewOrder, setShowNewOrder] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <BikeIcon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">BikeTrack Pro</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">Sistema de Gestión de Taller</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/tracking"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Portal Cliente
              </Link>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                <SettingsIcon className="w-5 h-5 text-muted-foreground" />
              </button>
              <button
                onClick={() => setShowNewOrder(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                <PlusIcon className="w-4 h-4" />
                Nueva Orden
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg"
            >
              {mobileMenuOpen ? (
                <XIcon className="w-5 h-5 text-foreground" />
              ) : (
                <MenuIcon className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border space-y-2">
              <Link
                href="/tracking"
                className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg"
              >
                Portal Cliente
              </Link>
              <button
                onClick={() => {
                  setShowNewOrder(true)
                  setMobileMenuOpen(false)
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium"
              >
                <PlusIcon className="w-4 h-4" />
                Nueva Orden
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Welcome Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground">Panel de Control</h2>
          <p className="text-muted-foreground">Gestiona las órdenes de servicio de tu taller</p>
        </div>

        {/* Stats */}
        <StatsCards />

        {/* Orders Table */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Órdenes Recientes</h3>
          <OrdersTable />
        </div>
      </main>

      {/* New Order Modal */}
      {showNewOrder && <NewOrderModal onClose={() => setShowNewOrder(false)} />}
    </div>
  )
}
