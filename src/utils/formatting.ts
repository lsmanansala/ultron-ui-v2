export function formatNumber(value: number): string {
  if (isNaN(value)) return '0'
  return new Intl.NumberFormat().format(value)
}

export function formatLargeNumber(value: number): string {
  if (value >= 1000_000_000_000) {
    return `${(value / 1_000_000_000_000).toFixed(2)} T`
  } else if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)} B`
  } else if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)} M`
  } else if (value >= 1_000) {
    return `${(value / 1_000).toFixed(2)} K`
  }
  return value.toString()
}

