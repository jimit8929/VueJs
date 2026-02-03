<script setup>
import { ref, watch } from "vue";
import { defineEmits } from "vue";

const emit = defineEmits(["update:group"]);

const selectedGroup = ref("");

watch(selectedGroup, (val) => {
  emit("update:group", val);
});
</script>

<template>
  <div class="grouping">
    <select v-model="selectedGroup">
      <option value="">
        No Grouping
      </option>
      <option value="category">
        Group by Category
      </option>
      <option value="stock">
        Group by Stock
      </option>
    </select>
  </div>
</template>

<style scoped>
.grouping {
  margin: 12px 0;
}

select {
  padding: 6px;
}
</style>
