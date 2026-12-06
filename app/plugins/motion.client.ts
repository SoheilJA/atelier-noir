export default defineNuxtPlugin((nuxtApp) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  nuxtApp.hook('app:mounted', () => {
    const start = async () => {
      const { createMotion } = await import('~/motion')
      const motion = createMotion()

      // بارگذاری اول: اگر پریلودر در کار است، همه چیز را (حتی بالای فولد) انیمیت کن
      motion.scan(document, document.documentElement.classList.contains('pre'))

      // جابه‌جایی بین صفحه‌ها
      nuxtApp.hook('page:finish', () => {
        const main = document.querySelector('main')
        if (main) motion.scan(main, true)
        motion.refresh()
      })
    }

    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 })
    else setTimeout(start, 200)
  })
})