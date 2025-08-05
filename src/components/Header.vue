<script setup>
import { defineProps } from "vue";

const props = defineProps({
  total: { type: Number, required: true },
  income: {
    type: Number,
    required: true,
  },
  expense: {
    type: Number,
    required: true,
  },
});
</script>

<template>
  <h2>Expense Tracker</h2>

  <div class="container">
    <h4>Your Balance</h4>
    <h1 id="balance" class="">${{ total }}</h1>
  </div>
  <div class="inc-exp-container">
    <div>
      <h4>Income</h4>
      <p id="money-plus" class="money plus">+${{ income }}</p>
    </div>
    <div>
      <h4>Expense</h4>
      <p id="money-minus" class="money minus">${{ expense }}</p>
    </div>
  </div>
</template>
