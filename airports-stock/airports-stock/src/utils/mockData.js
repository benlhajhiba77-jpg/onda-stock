// src/utils/mockData.js

export const CATEGORIES = ['Hydraulique', 'Électrique', 'Mécanique', 'Pneumatique', 'Électronique', 'Sécurité']
export const LOCATIONS  = ['Atelier Central', 'Magasin A', 'Magasin B', 'Hangar Nord', 'Hangar Sud']
export const SUPPLIERS  = ['Airbus', 'Boeing', 'Thales', 'Safran', 'Honeywell', 'Collins Aerospace']

export const STATUS_CONFIG = {
  healthy:  { label: 'En stock',      color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  warning:  { label: 'Stock faible',  color: 'bg-amber-100   text-amber-700   dark:bg-amber-900/30   dark:text-amber-400'   },
  critical: { label: 'Critique',      color: 'bg-red-100     text-red-700     dark:bg-red-900/30     dark:text-red-400'     },
  out:      { label: 'Épuisé',        color: 'bg-slate-100   text-slate-600   dark:bg-slate-700      dark:text-slate-400'   },
}

export const SERIAL_STATUS = {
  available: { label: 'Disponible', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  used:      { label: 'Utilisé',    color: 'bg-blue-100    text-blue-700    dark:bg-blue-900/30    dark:text-blue-400'    },
  damaged:   { label: 'Endommagé', color: 'bg-red-100     text-red-700     dark:bg-red-900/30     dark:text-red-400'     },
}

export function getStockStatus(qty, min) {
  if (qty === 0)         return 'out'
  if (qty <= min)        return 'critical'
  if (qty <= min * 1.5)  return 'warning'
  return 'healthy'
}

let _idCounter = 100

export const mockInventory = [
  { id: 1,  name: 'Filtre hydraulique HP-400',   category: 'Hydraulique',   quantity: 45,  minQty: 10, price: 1250,  unit: 'pcs', location: 'Magasin A',       supplier: 'Safran',            ref: 'HYD-001', lastUpdated: '2025-04-01' },
  { id: 2,  name: 'Vanne de pression PN16',       category: 'Hydraulique',   quantity: 8,   minQty: 10, price: 3400,  unit: 'pcs', location: 'Atelier Central',  supplier: 'Honeywell',         ref: 'HYD-002', lastUpdated: '2025-04-02' },
  { id: 3,  name: 'Câble électrique 2.5mm²',      category: 'Électrique',    quantity: 3,   minQty: 20, price: 85,    unit: 'm',   location: 'Magasin B',        supplier: 'Thales',            ref: 'ELC-001', lastUpdated: '2025-04-03' },
  { id: 4,  name: 'Disjoncteur triphasé 32A',     category: 'Électrique',    quantity: 22,  minQty: 5,  price: 680,   unit: 'pcs', location: 'Magasin A',        supplier: 'Collins Aerospace', ref: 'ELC-002', lastUpdated: '2025-03-28' },
  { id: 5,  name: 'Joint torique Ø45',            category: 'Mécanique',     quantity: 0,   minQty: 50, price: 45,    unit: 'pcs', location: 'Atelier Central',  supplier: 'Airbus',            ref: 'MEC-001', lastUpdated: '2025-04-01' },
  { id: 6,  name: 'Roulement SKF 6205',           category: 'Mécanique',     quantity: 14,  minQty: 10, price: 320,   unit: 'pcs', location: 'Hangar Nord',      supplier: 'Boeing',            ref: 'MEC-002', lastUpdated: '2025-04-04' },
  { id: 7,  name: 'Compresseur pneumatique 10L',  category: 'Pneumatique',   quantity: 4,   minQty: 5,  price: 8500,  unit: 'pcs', location: 'Hangar Sud',       supplier: 'Safran',            ref: 'PNE-001', lastUpdated: '2025-04-03' },
  { id: 8,  name: 'Tuyau flexible DN25',          category: 'Pneumatique',   quantity: 120, minQty: 30, price: 180,   unit: 'm',   location: 'Magasin B',        supplier: 'Honeywell',         ref: 'PNE-002', lastUpdated: '2025-04-02' },
  { id: 9,  name: 'Carte PCB contrôleur',         category: 'Électronique',  quantity: 6,   minQty: 3,  price: 12500, unit: 'pcs', location: 'Atelier Central',  supplier: 'Thales',            ref: 'ELN-001', lastUpdated: '2025-04-01' },
  { id: 10, name: 'Capteur de proximité NPN',     category: 'Électronique',  quantity: 2,   minQty: 5,  price: 950,   unit: 'pcs', location: 'Magasin A',        supplier: 'Collins Aerospace', ref: 'ELN-002', lastUpdated: '2025-03-30' },
  { id: 11, name: 'Extincteur CO2 5kg',           category: 'Sécurité',      quantity: 18,  minQty: 8,  price: 2200,  unit: 'pcs', location: 'Hangar Nord',      supplier: 'Airbus',            ref: 'SEC-001', lastUpdated: '2025-04-02' },
  { id: 12, name: 'Détecteur de fumée optique',   category: 'Sécurité',      quantity: 35,  minQty: 10, price: 780,   unit: 'pcs', location: 'Hangar Sud',       supplier: 'Boeing',            ref: 'SEC-002', lastUpdated: '2025-04-04' },
]

export const mockSerials = [
  { id: 1,  serial: 'SN-HYD-001-2024-001', itemId: 1,  itemName: 'Filtre hydraulique HP-400',  status: 'available', location: 'Magasin A',      installedOn: null,         installedBy: null,        createdAt: '2024-01-15' },
  { id: 2,  serial: 'SN-HYD-001-2024-002', itemId: 1,  itemName: 'Filtre hydraulique HP-400',  status: 'used',      location: 'Hangar Nord',    installedOn: '2024-03-10', installedBy: 'A. Benali', createdAt: '2024-01-15' },
  { id: 3,  serial: 'SN-HYD-001-2024-003', itemId: 1,  itemName: 'Filtre hydraulique HP-400',  status: 'damaged',   location: 'Atelier Central',installedOn: '2024-02-20', installedBy: 'K. Fassi',  createdAt: '2024-01-15' },
  { id: 4,  serial: 'SN-ELC-001-2024-001', itemId: 4,  itemName: 'Disjoncteur triphasé 32A',   status: 'available', location: 'Magasin A',      installedOn: null,         installedBy: null,        createdAt: '2024-02-01' },
  { id: 5,  serial: 'SN-ELC-001-2024-002', itemId: 4,  itemName: 'Disjoncteur triphasé 32A',   status: 'used',      location: 'Hangar Sud',     installedOn: '2024-04-01', installedBy: 'S. Moukrim',createdAt: '2024-02-01' },
  { id: 6,  serial: 'SN-PCB-001-2024-001', itemId: 9,  itemName: 'Carte PCB contrôleur',       status: 'available', location: 'Atelier Central',installedOn: null,         installedBy: null,        createdAt: '2024-03-10' },
  { id: 7,  serial: 'SN-PCB-001-2024-002', itemId: 9,  itemName: 'Carte PCB contrôleur',       status: 'used',      location: 'Hangar Nord',    installedOn: '2024-03-25', installedBy: 'A. Benali', createdAt: '2024-03-10' },
  { id: 8,  serial: 'SN-SEC-001-2024-001', itemId: 11, itemName: 'Extincteur CO2 5kg',         status: 'available', location: 'Hangar Nord',    installedOn: null,         installedBy: null,        createdAt: '2024-04-01' },
]

let _histId = 50
export const mockHistory = [
  { id: ++_histId, timestamp: '2025-04-04T14:32:00', user: 'Ahmed Benali',   action: 'ADD',    itemName: 'Extincteur CO2 5kg',          category: 'Sécurité',     details: 'Ajout de 10 unités au stock',          qty: 10   },
  { id: ++_histId, timestamp: '2025-04-04T11:15:00', user: 'Sara Moukrim',   action: 'UPDATE', itemName: 'Filtre hydraulique HP-400',    category: 'Hydraulique',  details: 'Mise à jour du stock minimum (8→10)',   qty: null },
  { id: ++_histId, timestamp: '2025-04-03T16:45:00', user: 'Ahmed Benali',   action: 'DELETE', itemName: 'Joint torique Ø30',            category: 'Mécanique',    details: 'Article supprimé (obsolète)',           qty: null },
  { id: ++_histId, timestamp: '2025-04-03T09:22:00', user: 'Karim Fassi',    action: 'ADD',    itemName: 'Capteur de proximité NPN',     category: 'Électronique', details: 'Ajout de 5 unités au stock',            qty: 5    },
  { id: ++_histId, timestamp: '2025-04-02T15:10:00', user: 'Sara Moukrim',   action: 'ADD',    itemName: 'Tuyau flexible DN25',          category: 'Pneumatique',  details: 'Ajout de 50 mètres au stock',           qty: 50   },
  { id: ++_histId, timestamp: '2025-04-02T13:00:00', user: 'Karim Fassi',    action: 'UPDATE', itemName: 'Roulement SKF 6205',           category: 'Mécanique',    details: 'Prix mis à jour (280→320 MAD)',         qty: null },
  { id: ++_histId, timestamp: '2025-04-01T10:30:00', user: 'Ahmed Benali',   action: 'MOVE',   itemName: 'Câble électrique 2.5mm²',     category: 'Électrique',   details: 'Transfert Magasin A → Magasin B',      qty: null },
  { id: ++_histId, timestamp: '2025-03-30T14:00:00', user: 'Sara Moukrim',   action: 'ADD',    itemName: 'Carte PCB contrôleur',         category: 'Électronique', details: 'Ajout de 3 unités au stock',            qty: 3    },
  { id: ++_histId, timestamp: '2025-03-29T11:45:00', user: 'Karim Fassi',    action: 'ADD',    itemName: 'Compresseur pneumatique 10L',  category: 'Pneumatique',  details: 'Ajout de 4 unités au stock',            qty: 4    },
  { id: ++_histId, timestamp: '2025-03-28T16:20:00', user: 'Ahmed Benali',   action: 'DELETE', itemName: 'Vanne solénoïde 24V',          category: 'Hydraulique',  details: 'Article supprimé (remplacé)',           qty: null },
]

export const mockUsers = [
  { id: 1, name: 'Ahmed Benali',  email: 'ahmed@onda.ma',  role: 'Admin',      avatar: 'AB', password: 'admin123' },
  { id: 2, name: 'Sara Moukrim',  email: 'sara@onda.ma',   role: 'Gestionnaire', avatar: 'SM', password: 'admin123' },
  { id: 3, name: 'Karim Fassi',   email: 'karim@onda.ma',  role: 'Technicien', avatar: 'KF', password: 'admin123' },
]
