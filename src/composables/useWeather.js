import { ref, onMounted } from 'vue'

// Open-Meteo: gratuita, senza chiave. Coordinate di Roma.
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=41.89&longitude=12.48' +
  '&current=temperature_2m,weather_code&timezone=Europe%2FRome'

// Codici meteo WMO raggruppati: [ultimo codice del gruppo, descrizione, icona]
const CONDITIONS = [
  [0, 'Sereno', '☀️'],
  [2, 'Poco nuvoloso', '🌤️'],
  [3, 'Nuvoloso', '☁️'],
  [48, 'Nebbia', '🌫️'],
  [57, 'Pioggerella', '🌦️'],
  [67, 'Pioggia', '🌧️'],
  [77, 'Neve', '❄️'],
  [82, 'Rovesci', '🌧️'],
  [86, 'Neve a rovesci', '🌨️'],
  [99, 'Temporale', '⛈️'],
]

function describe(code) {
  const found = CONDITIONS.find(([max]) => code <= max)
  return { label: found[1], icon: found[2] }
}

export function useWeather() {
  const temperature = ref(null)
  const condition = ref(null)
  const loading = ref(true)
  const error = ref('')

  async function load() {
    loading.value = true
    error.value = ''
    try {
      const response = await fetch(WEATHER_URL)
      if (!response.ok) throw new Error(`Errore ${response.status}`)
      const { current } = await response.json()
      temperature.value = Math.round(current.temperature_2m)
      condition.value = describe(current.weather_code)
    } catch {
      error.value = 'Meteo non disponibile.'
    } finally {
      loading.value = false
    }
  }

  onMounted(load)

  return { temperature, condition, loading, error }
}
