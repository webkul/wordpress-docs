<script setup>
import { ref } from "vue";
defineProps({ checkout: Boolean });
const cash = ref(10);
const tip = ref(false);
const machine = ref("Front counter");
const machines = [
  ["Front counter", "4821"],
  ["Service desk", "7690"],
];
const eur = (amount) => "€" + amount.toFixed(2);
</script>

<template>
  <section class="teya-example" aria-label="Interactive example">
    <div class="teya-options">
      <strong>Interactive example</strong>
      <template v-if="checkout">
        <label for="cash-share">Cash received for a €30 sale</label>
        <select id="cash-share" v-model="cash">
          <option v-for="value in [0, 5, 10, 15, 20, 25]" :key="value" :value="value">
            {{ value ? eur(value) : "Card only" }}
          </option>
        </select>
        <label><input v-model="tip" type="checkbox" /> Add a €2 tip on the machine</label>
        <small>This example sends no payment.</small>
      </template>
      <template v-else>
        <span>Choose a machine at River Market.</span>
        <label v-for="[name, serial] in machines" :key="name" class="teya-choice">
          <input v-model="machine" type="radio" name="machine" :value="name" />
          <span>{{ name }}<small>Serial ending in {{ serial }}</small></span>
        </label>
      </template>
    </div>
    <div class="teya-result" aria-live="polite" aria-atomic="true">
      <template v-if="checkout">
        <small>Send to Teya before tip</small>
        <b>{{ eur(30 - cash) }}</b>
        <div>Cash <strong>{{ eur(cash) }}</strong></div>
        <div>Order Tip <strong>{{ eur(tip ? 2 : 0) }}</strong></div>
        <div>Card charge <strong>{{ eur(30 - cash + (tip ? 2 : 0)) }}</strong></div>
        <div class="teya-total">Receipt total <strong>{{ eur(30 + (tip ? 2 : 0)) }}</strong></div>
      </template>
      <template v-else>
        <small>Register header</small>
        <b>Teya: {{ machine }}</b>
        <span>The next card request goes to {{ machine }}.</span>
      </template>
    </div>
  </section>
</template>

<style scoped>
.teya-example {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
  border: 1px solid var(--vp-c-border);
  border-radius: 14px;
  overflow: hidden;
  margin: 1.4rem 0;
  line-height: 1.45;
  font-size: 0.95rem;
}
.teya-options, .teya-result {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.7rem;
  padding: 1.35rem;
}
.teya-options select, .teya-choice {
  background: var(--vp-c-bg);
  color: inherit;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  padding: 0.6rem;
  font: inherit;
}
.teya-options label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.teya-options input, .teya-options select, .teya-choice {
  cursor: pointer;
  accent-color: #007961;
}
.teya-choice:has(:checked) { border-color: #00a987; }
.teya-example small { display: block; font-size: 0.84rem; }
.teya-result {
  background: #103b38;
  color: #fff;
  gap: 0.35rem;
  font-variant-numeric: tabular-nums;
}
.teya-result b { color: #8ef1d6; font-size: 1.45rem; margin-bottom: 0.45rem; }
.teya-result div { display: flex; justify-content: space-between; }
.teya-result .teya-total { border-top: 1px solid #ffffff55; padding-top: 0.6rem; margin-top: 0.25rem; }
</style>
