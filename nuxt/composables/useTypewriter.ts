export function useTypewriter(
  strings: string[],
  speed = 90,
  deletingSpeed = 45,
  pause = 2800,
) {
  const displayed = ref('')
  const currentIndex = ref(0)
  const isDeleting = ref(false)
  let timer: ReturnType<typeof setTimeout>

  function tick() {
    const current = strings[currentIndex.value]

    if (!isDeleting.value) {
      displayed.value = current.slice(0, displayed.value.length + 1)
      if (displayed.value === current) {
        isDeleting.value = true
        timer = setTimeout(tick, pause)
        return
      }
    } else {
      displayed.value = current.slice(0, displayed.value.length - 1)
      if (displayed.value === '') {
        isDeleting.value = false
        currentIndex.value = (currentIndex.value + 1) % strings.length
        timer = setTimeout(tick, 400)
        return
      }
    }

    timer = setTimeout(tick, isDeleting.value ? deletingSpeed : speed)
  }

  onMounted(() => {
    timer = setTimeout(tick, 600)
  })

  onUnmounted(() => clearTimeout(timer))

  return { displayed }
}
