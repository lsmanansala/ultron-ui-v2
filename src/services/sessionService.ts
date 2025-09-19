import api from './api'

export interface Session {
  _id: string
  title: string
  date: string
  source: string
  messages: {
    sender: string
    text: string
  }[]
}

export default class SessionService {
  async getAll(): Promise<Session[]> {
    const { data } = await api.get<Session[]>('/sessions')
    return data
  }

  async getById(id: string): Promise<Session> {
    const { data } = await api.get<Session>(`/sessions/${id}`)
    return data
  }
}

