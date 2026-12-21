<script setup>
// Meteo e temperatura di Roma
defineProps({
  temperature: Number,
  condition: Object,
  loading: Boolean,
  error: String,
})
</script>

<template>
  <section class="weather" aria-labelledby="weather-title">
    <h2 id="weather-title">Roma adesso</h2>
    <p v-if="loading" role="status">Carico il meteo…</p>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <template v-else>
      <p class="weather__icon" aria-hidden="true">{{ condition.icon }}</p>
      <p class="weather__temp">{{ temperature }}°C</p>
      <p class="weather__label">{{ condition.label }}</p>
    </template>
  </section>
</template>

<style scoped>
.weather {
  padding: 20px 24px;
  text-align: center;
  color: #fff;
  background: linear-gradient(160deg, #1d6f4a, #14532d);
  border-radius: 18px;
}
h2 { margin: 0; font-size: 1.15rem; }
p { margin: 0; }
.weather__icon { margin-top: 8px; font-size: 3rem; }
.weather__temp { font-size: 2.8rem; font-weight: 700; }
.weather__label { opacity: 0.9; }
</style>
