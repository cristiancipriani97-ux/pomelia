<script setup>
// Box grigio con i kWh della giornata, che aumentano ogni secondo
defineProps({ value: Number })
</script>

<template>
  <section class="kwh" aria-labelledby="kwh-title">
    <h2 id="kwh-title">Energia di oggi</h2>
    <p class="kwh__value" aria-live="off">{{ value }}</p>
    <p class="kwh__unit">kWh</p>
  </section>
</template>

<style scoped>
.kwh {
  padding: 24px;
  text-align: center;
  background: var(--gray);
  border-radius: 18px;
}
h2 { margin: 0 0 8px; font-size: 1.15rem; }
p { margin: 0; }
.kwh__value { font-size: 3.4rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.kwh__unit { color: var(--muted); font-weight: 600; }
</style>
