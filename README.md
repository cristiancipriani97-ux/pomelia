# Hotel Pomelia · Dashboard solare

Dashboard in **Vue 3** per monitorare i pannelli solari dell'Hotel Pomelia: produzione di energia, log di sistema e meteo di Roma.

**Sito online:** [INSERISCI QUI IL LINK DEL SITO]

## Cosa mostra

- Potenza in produzione, energia del mese e prevista fino a sera (dall'API dei pannelli)
- I log di sistema della giornata
- Meteo e temperatura attuale a Roma (Open-Meteo)
- Contatore dei kWh di oggi che sale di 1 ogni secondo

## Tecnologie

| Cosa | Perché |
| --- | --- |
| Vue 3 (`<script setup>`) | Poco codice e interfaccia che si aggiorna da sola |
| Vite | Avvio rapido e build leggera |
| Open-Meteo | Meteo gratuito, senza chiave API |

## Come avviarlo

```
git clone https://github.com/cristiancipriani97-ux/pomelia.git
cd pomelia
npm install
npm run dev
```

## Struttura

```
src/
├─ App.vue                 # assembla la pagina
├─ components/
│  ├─ StatCard.vue         # riquadro con un valore
│  ├─ LogList.vue          # elenco dei log
│  ├─ WeatherCard.vue      # meteo di Roma
│  └─ KwhCounter.vue       # box grigio con il contatore
└─ composables/
   ├─ useSolar.js          # chiamata all'API dei pannelli
   ├─ useWeather.js        # chiamata all'API meteo
   └─ useLiveCounter.js    # contatore che sale ogni secondo
```

## Pubblicazione

`npm run build` crea la cartella `dist`, da trascinare su Netlify Drop.
