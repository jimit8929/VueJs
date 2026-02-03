<script setup>
//vue
import { onMounted, ref, defineProps } from "vue";

//composables
import { useItems } from "@/composables/useItems";

//router
import { useRouter } from "vue-router";

const props = defineProps({
  id: {
    type: [String, Number],
    required: true
  }
});
const router = useRouter();

const { items, fetchItems } = useItems();
const item = ref(null);

onMounted(async () => {
  if (!items.value.length) {
    await fetchItems();
  }

  item.value = items.value.find((i) => i.id == props.id);
});

function goBack() {
  router.back();
}
</script>

<template>
  <div v-if="item">
    <button @click="goBack">
      ← Back
    </button>

    <h2 class="itemDetailsTitle">
      Items Details
    </h2>
    <div class="detailsSection">
      <p><strong>Title: </strong>{{ item.title }}</p>
      <p><strong>ID:</strong> {{ item.id }}</p>
      <p><strong>Category:</strong> {{ item.category }}</p>
      <p><strong>Price:</strong> ${{ item.price }}</p>
      <p><strong>Stock:</strong> {{ item.stock }}</p>
    </div>
  </div>

  <div v-else>
    Loading item...
  </div>
</template>

<style scoped>
button {
  margin-bottom: 10px;
}

.itemDetailsTitle {
  padding: 12px;
  text-decoration: underline;
}

.detailsSection {
  margin-left: 8px;
  border: 1px solid black;
  padding: 4px;
  border-radius: 8px;
}
</style>
