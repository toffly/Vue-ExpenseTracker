<script setup>
import AddTransaction from "./components/AddTransaction.vue";
import Header from "./components/Header.vue";
import TransactionList from "./components/TransactionList.vue";
import { toast } from "vue3-toastify";

import { computed, ref, onMounted } from "vue";

const transaction = ref([]);

onMounted(() => {
  const savedTransaction = JSON.parse(localStorage.getItem("transaction")); //only string are in local storage

  if (savedTransaction) {
    transaction.value = savedTransaction;
  }
});

const total = computed(() => {
  return transaction.value
    .reduce((acc, transaction) => {
      return acc + transaction.amount;
    }, 0)
    .toFixed(2);
});

const income = computed(() => {
  return transaction.value
    .filter((transaction) => transaction.amount > 0)
    .reduce((acc, transaction) => {
      return acc + transaction.amount;
    }, 0)
    .toFixed(2);
});

const expense = computed(() => {
  return transaction.value
    .filter((transaction) => transaction.amount < 0)
    .reduce((acc, transaction) => {
      return acc + transaction.amount;
    }, 0)
    .toFixed(2);
});

const handleTransactionSubmitted = (transactionData) => {
  transaction.value.push({
    id: generateUniqueId(),
    text: transactionData.text,
    amount: transactionData.amount,
  });

  saveTransactionToLocalStorage();

  toast.success("Transaction added");
};

const generateUniqueId = () => {
  return Math.floor(Math.random() * 1000000);
};

const handleTransactionDeleted = (id) => {
  transaction.value = transaction.value.filter(
    (transaction) => transaction.id !== id
  );

  saveTransactionToLocalStorage();
  toast.success("Transaction Deleted");
};

const saveTransactionToLocalStorage = () => {
  localStorage.setItem("transaction", JSON.stringify(transaction.value));
};
</script>

<template>
  <div class="container">
    <Header :total="+total" :income="+income" :expense="+expense" />
    <TransactionList
      :transaction="transaction"
      @transactionDeleted="handleTransactionDeleted"
    />
    <AddTransaction @transactionSubmitted="handleTransactionSubmitted" />
  </div>
</template>
