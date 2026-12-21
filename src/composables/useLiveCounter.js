import { ref, watch, onUnmounted } from 'vue'

// Contatore che parte da `start` e sale di 1 ogni secondo (bonus della traccia)
export function useLiveCounter(start) {
  const value = ref(0)
  let timer = null

  // Quando arriva il valore dell'API, riparto da lì
  watch(
    start,
    (initial) => {
      clearInterval(timer)
      if (initial == null) return
      value.value = initial
      timer = setInterval(() => value.value++, 1000)
    },
    { immediate: true },
  )

  // Ferma il timer quando il componente sparisce
  onUnmounted(() => clearInterval(timer))

  return value
}
