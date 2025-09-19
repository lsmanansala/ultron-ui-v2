import api from './api'

export interface ChatRequest {
  input: string
}

export interface ChatResponse {
  reply: string
}

export default class ChatService {
  async sendMessage(payload: ChatRequest): Promise<ChatResponse> {
    const { data } = await api.post<ChatResponse>('/command', payload)
    return data
  }
}
