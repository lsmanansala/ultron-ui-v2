import api from '@/services/api'
import type { IncomeSource, IncomeSourceDTO } from '@/types/ragnarok.interface'

export default class IncomeService {
  async getAllIncome(): Promise<IncomeSource[]> {
    const { data } = await api.get('/ragnarok/income')
    return data
  }

  async createIncome(payload: IncomeSourceDTO) {
    const { data } = await api.post('/ragnarok/income', payload)
    return data
  }

  async updateIncome(payload: IncomeSource) {
    const { _id, ...cleanPayload } = payload
    const { data } = await api.put(`/ragnarok/income/${_id}`, cleanPayload)
    return data
  }

  async deleteIncome(id: string) {
    const { data } = await api.delete(`/ragnarok/income/${id}`)
    return data
  }

  async getIncomeSummary() {
    const { data } = await api.get('/ragnarok/income/summary')

    return data
  }
}
