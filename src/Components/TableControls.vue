<script setup>

// vue
import { ref, watch } from "vue";
import { defineEmits } from "vue";

// composables
import { debounce } from "@/composables/Debounce";




const emit = defineEmits(["update:search", "update:sort"]);

const search = ref("");
const sort = ref("");


const emitSearch = debounce((val) => {
  // console.log("Debounced emit:", val);
  emit("update:search", val);
}, 400);




watch(search, (val) => {
  emitSearch(val);
});



watch(sort, (val) => {
  emit("update:sort", val);
});

</script>






<template>
  <div class="controls">
    <input
      v-model="search"
      placeholder="Search by title, category..."
    >

    <select v-model="sort">
      <option value="">
        No Sorting
      </option>
      <option value="title-asc">
        Title (A-Z)
      </option>
      <option value="title-desc">
        Title (Z-A)
      </option>
      <option value="price-asc">
        Price (Low → High)
      </option>
      <option value="price-desc">
        Price (High → Low)
      </option>
      <option value="stock-asc">
        Stock (Low → High)
      </option>
      <option value="stock-desc">
        Stock (High → Low)
      </option>
    </select>
  </div>
</template>






<style>
.controls {
  display: flex;
  gap: 12px;
  margin: 12px 0;
}

.controls input {
  min-width: 400px;
  padding: 6px;
}

.controls select {
  max-width: 200px;
  padding: 7px;
}
</style>
