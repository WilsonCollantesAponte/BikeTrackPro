export interface BikeOrder {
  id: string
  trackingCode: string
  clientName: string
  clientPhone: string
  clientEmail: string
  bikeBrand: string
  bikeModel: string
  bikeColor: string
  bikeSerial: string
  entryDate: string
  estimatedDate: string
  status: "received" | "diagnosis" | "waiting_approval" | "in_progress" | "quality_check" | "ready" | "delivered"
  diagnosis: string
  services: Service[]
  totalCost: number
  notes: string
  photos: string[]
}

export interface Service {
  id: string
  name: string
  description: string
  cost: number
  completed: boolean
}

export const statusConfig = {
  received: {
    label: "Recibido",
    description: "Bicicleta ingresada al taller",
    color: "bg-info",
    step: 1,
  },
  diagnosis: {
    label: "En Diagnóstico",
    description: "Evaluando el estado de la bicicleta",
    color: "bg-warning",
    step: 2,
  },
  waiting_approval: {
    label: "Esperando Aprobación",
    description: "Presupuesto enviado al cliente",
    color: "bg-warning",
    step: 3,
  },
  in_progress: {
    label: "En Reparación",
    description: "Trabajando en tu bicicleta",
    color: "bg-primary",
    step: 4,
  },
  quality_check: {
    label: "Control de Calidad",
    description: "Verificando el trabajo realizado",
    color: "bg-primary",
    step: 5,
  },
  ready: {
    label: "Lista para Retirar",
    description: "¡Tu bicicleta está lista!",
    color: "bg-success",
    step: 6,
  },
  delivered: {
    label: "Entregada",
    description: "Bicicleta entregada al cliente",
    color: "bg-muted",
    step: 7,
  },
}

export const mockOrders: BikeOrder[] = [
  {
    id: "1",
    trackingCode: "BT-2024-0001",
    clientName: "Carlos Mendoza",
    clientPhone: "+51 999 888 777",
    clientEmail: "carlos.mendoza@email.com",
    bikeBrand: "Trek",
    bikeModel: "Marlin 7",
    bikeColor: "Azul Metálico",
    bikeSerial: "TRK2024MTB001",
    entryDate: "2024-12-01",
    estimatedDate: "2024-12-05",
    status: "in_progress",
    diagnosis:
      "Frenos delanteros desgastados, cadena oxidada, necesita ajuste de cambios traseros. Llanta trasera presenta desgaste moderado.",
    services: [
      {
        id: "s1",
        name: "Cambio de pastillas de freno",
        description: "Pastillas Shimano originales",
        cost: 45,
        completed: true,
      },
      { id: "s2", name: "Cambio de cadena", description: "Cadena KMC 11 velocidades", cost: 65, completed: true },
      {
        id: "s3",
        name: "Ajuste de cambios",
        description: "Calibración completa del sistema",
        cost: 30,
        completed: false,
      },
      { id: "s4", name: "Lubricación general", description: "Lubricante premium para MTB", cost: 20, completed: false },
    ],
    totalCost: 160,
    notes: "Cliente solicita llamar antes de entregar",
    photos: [],
  },
  {
    id: "2",
    trackingCode: "BT-2024-0002",
    clientName: "María García",
    clientPhone: "+51 987 654 321",
    clientEmail: "maria.garcia@email.com",
    bikeBrand: "Specialized",
    bikeModel: "Allez Sport",
    bikeColor: "Rojo Racing",
    bikeSerial: "SPZ2024RD002",
    entryDate: "2024-12-02",
    estimatedDate: "2024-12-04",
    status: "ready",
    diagnosis:
      "Revisión general de rutina. Neumáticos en buen estado, frenos OK, solo requiere ajuste menor de dirección.",
    services: [
      { id: "s5", name: "Mantenimiento básico", description: "Revisión de 21 puntos", cost: 50, completed: true },
      { id: "s6", name: "Ajuste de dirección", description: "Calibración de headset", cost: 25, completed: true },
    ],
    totalCost: 75,
    notes: "",
    photos: [],
  },
  {
    id: "3",
    trackingCode: "BT-2024-0003",
    clientName: "Roberto Sánchez",
    clientPhone: "+51 912 345 678",
    clientEmail: "roberto.s@email.com",
    bikeBrand: "Giant",
    bikeModel: "Talon 29",
    bikeColor: "Negro Mate",
    bikeSerial: "GNT2024BK003",
    entryDate: "2024-12-03",
    estimatedDate: "2024-12-06",
    status: "diagnosis",
    diagnosis: "Pendiente evaluación completa. Cliente reporta ruido en pedalier y dificultad en cambios.",
    services: [],
    totalCost: 0,
    notes: "Bicicleta de uso diario, prioridad alta",
    photos: [],
  },
  {
    id: "4",
    trackingCode: "BT-2024-0004",
    clientName: "Ana Torres",
    clientPhone: "+51 945 678 123",
    clientEmail: "ana.torres@email.com",
    bikeBrand: "Cannondale",
    bikeModel: "Quick 4",
    bikeColor: "Verde Menta",
    bikeSerial: "CND2024GR004",
    entryDate: "2024-12-03",
    estimatedDate: "2024-12-05",
    status: "waiting_approval",
    diagnosis: "Requiere cambio completo de sistema de frenos (discos hidráulicos), cadena y cassette desgastados.",
    services: [
      {
        id: "s7",
        name: "Sistema de frenos hidráulicos",
        description: "Shimano Deore completo",
        cost: 280,
        completed: false,
      },
      { id: "s8", name: "Cassette nuevo", description: "Shimano 11-42T", cost: 95, completed: false },
      { id: "s9", name: "Cadena nueva", description: "KMC X11", cost: 55, completed: false },
      { id: "s10", name: "Mano de obra", description: "Instalación completa", cost: 70, completed: false },
    ],
    totalCost: 500,
    notes: "Esperando confirmación del cliente para proceder",
    photos: [],
  },
  {
    id: "5",
    trackingCode: "BT-2024-0005",
    clientName: "Diego Ramírez",
    clientPhone: "+51 956 789 012",
    clientEmail: "diego.ramirez@email.com",
    bikeBrand: "Scott",
    bikeModel: "Scale 980",
    bikeColor: "Naranja/Negro",
    bikeSerial: "SCT2024OR005",
    entryDate: "2024-12-04",
    estimatedDate: "2024-12-07",
    status: "received",
    diagnosis: "",
    services: [],
    totalCost: 0,
    notes: "Bicicleta recién ingresada, pendiente diagnóstico",
    photos: [],
  },
]

export const dashboardStats = {
  totalOrders: 47,
  inProgress: 8,
  completedThisMonth: 35,
  revenue: 4850,
  averageTime: 3.2,
  satisfaction: 98,
}
