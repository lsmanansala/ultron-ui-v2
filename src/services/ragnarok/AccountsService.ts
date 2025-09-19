import api from '../api.ts'
import type { Account, AccountDTO } from '@/types/ragnarok.interface.ts'


export default class AccountService {
  async getAllAccounts(): Promise<Account[]> {
    const { data } = await api.get<Account[]>('/ragnarok/accounts')
    return data
  }

  async getAllAccount(_id: string): Promise<Account[]> {
    const { data } = await api.get<Account[]>(`/ragnarok/accounts/${_id}`)
    return data
  }

  async createAccount(payload: AccountDTO) {
    const { data } = await api.post(`/ragnarok/accounts/`, payload)
    return data
  }

  async updateAccount(id: string, payload: AccountDTO) {
    const { data } = await api.put(`/ragnarok/accounts/${id}`, payload)
    return data
  }
}
