import api from '@/services/api'
import type { GoldSession, GoldSessionDTO } from '@/types/ragnarok.interface'
import IncomeService from './IncomeService'

export default class GoldService {
  async getAllSessions(): Promise<GoldSession[]> {
    const { data } = await api.get('/ragnarok/goldfarm')
    return data
  }

  async createSession(payload: GoldSessionDTO) {
    const { data } = await api.post('/ragnarok/goldfarm', payload)
    return data
  }

  async updateSession(payload: GoldSession) {
    const { _id, ...cleanPayload } = payload
    const { data } = await api.put(`/ragnarok/goldfarm/${_id}`, cleanPayload)
    return data
  }

  async deleteSession(id: string) {
    const { data } = await api.delete(`/ragnarok/goldfarm/${id}`)
    return data
  }
}
