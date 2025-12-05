import { BikeIcon, WrenchIcon, DollarIcon, ClockIcon, TrendingUpIcon, StarIcon } from "@/components/icons"
import { dashboardStats } from "@/lib/mock-data"

export function StatsCards() {
  const stats = [
    {
      title: "Total Órdenes",
      value: dashboardStats.totalOrders,
      subtitle: "este mes",
      icon: BikeIcon,
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "En Progreso",
      value: dashboardStats.inProgress,
      subtitle: "actualmente",
      icon: WrenchIcon,
      trend: "3 urgentes",
      trendUp: false,
    },
    {
      title: "Ingresos",
      value: `S/. ${dashboardStats.revenue.toLocaleString()}`,
      subtitle: "este mes",
      icon: DollarIcon,
      trend: "+18%",
      trendUp: true,
    },
    {
      title: "Tiempo Promedio",
      value: `${dashboardStats.averageTime} días`,
      subtitle: "por reparación",
      icon: ClockIcon,
      trend: "-0.5 días",
      trendUp: true,
    },
    {
      title: "Satisfacción",
      value: `${dashboardStats.satisfaction}%`,
      subtitle: "clientes satisfechos",
      icon: StarIcon,
      trend: "+2%",
      trendUp: true,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-colors"
        >
          <div className="flex items-start justify-between">
            <div className="p-2 bg-primary/10 rounded-lg">
              <stat.icon className="w-5 h-5 text-primary" />
            </div>
            <div
              className={`flex items-center gap-1 text-xs font-medium ${stat.trendUp ? "text-primary" : "text-warning"}`}
            >
              {stat.trendUp && <TrendingUpIcon className="w-3 h-3" />}
              {stat.trend}
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
