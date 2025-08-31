// src/hooks/useDebounceThrottle.ts
import { onUnmounted } from 'vue'

/**
 * 防抖函数
 * @param fn 需要防抖的函数
 * @param delay 延迟时间(毫秒)，默认300ms
 */
export function useDebounce<F extends (...args: any[]) => any>(
  fn: F,
  delay: number = 300,
): (...args: Parameters<F>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  // 组件卸载时清除定时器
  onUnmounted(() => {
    if (timeoutId) clearTimeout(timeoutId)
  })

  return function (this: any, ...args: Parameters<F>) {
    if (timeoutId) clearTimeout(timeoutId)

    timeoutId = setTimeout(() => {
      fn.apply(this, args)
      timeoutId = null
    }, delay)
  }
}

/**
 * 节流函数
 * @param fn 需要节流的函数
 * @param interval 执行间隔(毫秒)，默认300ms
 */
export function useThrottle<F extends (...args: any[]) => any>(
  fn: F,
  interval: number = 300,
): (...args: Parameters<F>) => void {
  let lastExecTime = 0
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  // 组件卸载时清除定时器
  onUnmounted(() => {
    if (timeoutId) clearTimeout(timeoutId)
  })

  return function (this: any, ...args: Parameters<F>) {
    const now = Date.now()
    const elapsed = now - lastExecTime

    // 清除可能存在的延迟执行
    if (timeoutId) {
      clearTimeout(timeoutId)
      timeoutId = null
    }

    // 如果距离上次执行超过间隔时间，立即执行
    if (elapsed > interval) {
      fn.apply(this, args)
      lastExecTime = now
    } else {
      // 否则设置延迟执行
      timeoutId = setTimeout(() => {
        fn.apply(this, args)
        lastExecTime = Date.now()
        timeoutId = null
      }, interval - elapsed)
    }
  }
}
