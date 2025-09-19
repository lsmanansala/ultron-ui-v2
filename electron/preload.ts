// You can safely expose APIs here if needed
import { contextBridge } from 'electron'

export {};
contextBridge.exposeInMainWorld('ultronEnv', {
  source: 'electron'
})
