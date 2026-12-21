<script setup>
// Un riquadro con un'etichetta e un valore (es. "Produzione 5.4 kW")
defineProps({
  icon: String,
  label: String,
  value: [Number, String],
  unit: String,
})
</script>

<template>
  <article class="stat">
    <span class="stat__icon" aria-hidden="true">{{ icon }}</span>
    <p class="stat__label">{{ label }}</p>
    <p class="stat__value">
      {{ value }} <span class="stat__unit">{{ unit }}</span>
    </p>
  </article>
</template>

<style scoped>
.stat {
  padding: 20px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
}
.stat__icon { font-size: 1.6rem; }
.stat__label { margin: 8px 0 4px; color: var(--muted); font-size: 0.95rem; }
.stat__value { margin: 0; font-size: 2rem; font-weight: 700; }
.stat__unit { font-size: 1rem; font-weight: 500; color: var(--muted); }
</style>
