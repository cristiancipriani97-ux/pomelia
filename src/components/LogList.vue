<script setup>
// Elenco dei log di sistema, con l'orario a sinistra e il messaggio a destra
defineProps({ logs: Array })

// "2025-05-14T06:00:12" -> "06:00"
const time = (timestamp) => timestamp.slice(11, 16)
</script>

<template>
  <section class="logs" aria-labelledby="logs-title">
    <h2 id="logs-title">Log di sistema</h2>
    <ul>
      <li v-for="log in logs" :key="log.id">
        <time class="logs__time" :datetime="log.timestamp">{{ time(log.timestamp) }}</time>
        <span>{{ log.message }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.logs {
  padding: 20px 24px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
}
h2 { margin: 0 0 12px; font-size: 1.15rem; }
ul { margin: 0; padding: 0; list-style: none; max-height: 340px; overflow-y: auto; }
li { display: flex; gap: 16px; padding: 10px 0; border-top: 1px solid var(--line); }
li:first-child { border-top: none; }
.logs__time { flex: none; font-variant-numeric: tabular-nums; font-weight: 600; color: var(--green); }
</style>
