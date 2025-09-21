/**
 * 获取url中的query参数
 * @param key  query参数的key
 * @param url  url地址，默认当前页面url
 * @returns
 */
export function getQueryParam(key: string, url: string = window.location.href): string | null {
  try {
    const urlObj = new URL(url)
    return urlObj.searchParams.get(key)
  } catch (err) {
    return null
  }
}

// timestamp: "00:00:00-00:03:29"
export function parseTimestamp(timestamp: string): { start: number; end: number; total: number } {
  const [start, end] = timestamp.split('-')
  return {
    start: parseTime(start),
    end: parseTime(end),
    total: parseTime(end) - parseTime(start),
  }
}

function parseTime(time: string): number {
  const [hours, minutes, seconds] = time.split(':').map(Number)
  return hours * 60 * 60 + minutes * 60 + seconds
}
