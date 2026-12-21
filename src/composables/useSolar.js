import { ref, onMounted } from 'vue'

// API pubblica (mock) con i dati dei pannelli solari e i log di sistema
const SOLAR_URL = 'https://anita-liberatore.github.io/pomelia-solar-api/solar.json'

// Scarica i dati dei pannelli e tiene traccia di caricamento ed errore
export function useSolar() {
  const energy = ref(null)
  const logs = ref([])
  const loading = ref(true)
  const error = ref('')

  async function load() {
    loading.value = true
    error.value = ''
    try {
      const response = await fetch(SOLAR_URL)
      if (!response.ok) throw new Error(`Errore ${response.status}`)
      const data = await response.json()
      energy.value = data.energy
      logs.value = data.logs
    } catch {
      error.value = 'Non riesco a leggere i dati dei pannelli.'
    } finally {
      loading.value = false
    }
  }

  onMounted(load)

  return { energy, logs, loading, error, reload: load }
}
