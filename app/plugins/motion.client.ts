export default defineNuxtPlugin((nuxtApp) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  onNuxtReady(async () => {
    const { createMotion } = await import('~/motion')
    const motion = createMotion()

    // Mutate text only after Nuxt has finished hydrating it.
    motion.scan(document, document.documentElement.classList.contains('pre'))

    nuxtApp.hook('page:finish', async () => {
      await nextTick()
      const main = document.querySelector('main')
      if (main) motion.scan(main, true)
      motion.refresh()
    })
  })
})
