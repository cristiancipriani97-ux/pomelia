<script setup>
import { computed } from 'vue'
import { useSolar } from './composables/useSolar'
import { useWeather } from './composables/useWeather'
import { useLiveCounter } from './composables/useLiveCounter'
import StatCard from './components/StatCard.vue'
import LogList from './components/LogList.vue'
import WeatherCard from './components/WeatherCard.vue'
import KwhCounter from './components/KwhCounter.vue'

const { energy, logs, loading, error, reload } = useSolar()
const weather = useWeather()

// Il contatore parte dai kWh di oggi restituiti dall'API
const todayKwh = useLiveCounter(computed(() => energy.value?.todayEnergy))
</script>

<template>
  <main class="dashboard">
    <header class="dashboard__header">
      <h1>Hotel Pomelia</h1>
      <p>Dashboard dei pannelli solari</p>
    </header>

    <p v-if="loading" role="status">Carico i dati dei pannelli…</p>
    <div v-else-if="error" role="alert" class="error">
      <p>{{ error }}</p>
      <button type="button" @click="reload">Riprova</button>
    </div>

    <div v-else class="dashboard__grid">
      <div class="dashboard__main">
        <div class="stats">
          <StatCard icon="⚡" label="Potenza in produzione" :value="energy.powerProduction" unit="kW" />
          <StatCard icon="📅" label="Energia del mese" :value="energy.monthEnergy" unit="kWh" />
          <StatCard icon="🌇" label="Prevista fino a sera" :value="energy.leftTimeEnergy" unit="kWh" />
        </div>
        <LogList :logs="logs" />
      </div>

      <aside class="dashboard__side">
        <WeatherCard
          :temperature="weather.temperature.value"
          :condition="weather.condition.value"
          :loading="weather.loading.value"
          :error="weather.error.value"
        />
        <KwhCounter :value="todayKwh" />
      </aside>
    </div>
  </main>
</template>

<style scoped>
.dashboard { width: min(94vw, 1100px); margin: 0 auto; padding: 32px 0 56px; }
.dashboard__header h1 { margin: 0; font-size: 2.2rem; }
.dashboard__header p { margin: 4px 0 28px; color: var(--muted); }
.dashboard__grid { display: grid; grid-template-columns: 1fr 320px; gap: 24px; align-items: start; }
.dashboard__main, .dashboard__side { display: flex; flex-direction: column; gap: 24px; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.error { padding: 20px; background: #fdecea; border-radius: 14px; }
.error button { padding: 8px 16px; font: inherit; font-weight: 600; color: #fff; background: var(--green); border: none; border-radius: 10px; cursor: pointer; }

@media (max-width: 860px) {
  .dashboard__grid { grid-template-columns: 1fr; }
  .stats { grid-template-columns: 1fr; }
}
</style>
