import api from '../api.ts'
import type { CraftingItem, CraftingItemDTO } from '@/types/ragnarok.interface.ts'


export default class CraftingService {
  async getAllCraftings(): Promise<CraftingItem[]> {
    const { data } = await api.get<CraftingItem[]>('/ragnarok/crafts')
    return data
  }

  async getCrafting(_id: string): Promise<CraftingItem[]> {
    const { data } = await api.get<CraftingItem[]>(`/ragnarok/crafts/${_id}`)
    return data
  }

  async createCrafting(payload: CraftingItemDTO) {
    const { data } = await api.post(`/ragnarok/crafts`, payload)
    return data
  }

  async updateCrafting(payload: CraftingItem) {
    const cleanPayload = { ...payload }
    delete cleanPayload._id

    const { data } = await api.put(`/ragnarok/crafts/${payload._id}`, cleanPayload)
    return data
  }
}
