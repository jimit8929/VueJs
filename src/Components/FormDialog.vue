<script setup>
import { ref, watch } from "vue";
import { defineProps, defineEmits } from "vue";



const props = defineProps({
  show: {
    type: Boolean,
    required: true,
  },
  initialData: {
    type: Object,
    default: () => ({
      title: "",
      category: "",
      price: 0,
      stock: 0,
    }),
  },
  title: {
    type: String,
    default: "Add Item",
  },
});

const emit = defineEmits(["submit", "cancel"]);

const form = ref({ ...props.initialData });



watch(
  () => props.show,
  (val) => {
    if (val) {
      form.value = { ...props.initialData };
    }
  },
);



function submit() {
  emit("submit", { ...form.value });
}

function cancel() {
  emit("cancel");
}
</script>



<template>
  <div
    v-if="show"
    class="overlay"
  >
    <div class="dialog">
      <h3>{{ title }}</h3>

      <input
        v-model="form.title"
        placeholder="Title"
      >
      <input
        v-model="form.category"
        placeholder="Category"
      >
      <input
        v-model.number="form.price"
        type="number"
        placeholder="Price"
      >
      <input
        v-model.number="form.stock"
        type="number"
        placeholder="Stock"
      >

      <div class="actions">
        <button @click="submit">
          Save
        </button>
        <button @click="cancel">
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>







<style scoped>

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem; 
}

.dialog {
  display: flex;
  flex-direction: column;
  background: white;
  padding: 16px;       
  border-radius: 6px;
  min-width: 300px;
}

.dialog input {
  margin-bottom: 8px;
  padding: 6px;
}


.dialog p {
  margin: 0;
  margin-bottom: 12px; 
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;             
  margin-top: 8px;
}

</style>
