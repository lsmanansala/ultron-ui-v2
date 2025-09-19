export {}

declare global {
  interface Window {
    ultronEnv?: {
      source: 'electron'
    }
  }
}
