export interface Account {
  _id: string
  username: string
  purpose: string
  description: string
}

export interface Requirement {
  name: string
  required: number
  owned: number
}

export interface CraftingItem {
  _id?: string;
  itemName: string;
  requirements: Requirement[]
}

export interface IncomeSource {
  _id?: string
  source: string
  type: 'zeny' | 'gold' | 'credit'
  amount: number
  createdAt?: string
}

export interface GoldSession {
  _id?: string
  account: string
  goldEarned: number
  hours: number
  createdAt?: string
}

export interface IncomeSummary {
  entriesCount: number
  totalCredits: number
  totalGold: number
  totalZenny: number
}

export type AccountDTO = Omit<Account, "_id">
export type CraftingItemDTO = Omit<CraftingItem, "_id">
export type IncomeSourceDTO = Omit<IncomeSource, "_id" | "createdAt">
export type GoldSessionDTO = Omit<GoldSession, "_id" | "createdAt">
