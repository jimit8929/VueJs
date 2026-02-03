import { ref } from "vue";
import axios from "axios";

export function useItems() {
  const items = ref([]);
  const loading = ref(false);
  const error = ref(null);

  async function fetchItems() {
    loading.value = true;
    error.value = null;

    try {
      const res = await axios.get("https://dummyjson.com/products");

      items.value = res.data.products.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        price: p.price,
        stock: p.stock,
      }));
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  }

  function deleteItem(id) {
    items.value = items.value.filter((item) => item.id !== id);
  }


  function addItem(payload) {

    if(!payload.title){
      alert("Title Required");
      return;
    }

    if(!payload.category){
      alert("Category Required");
      return;
    }

    const maxId = items.value.reduce(
      (max, item) => (item.id > max ? item.id : max),
      0,
    );

    items.value.unshift({
      id: maxId + 1,
      ...payload,
    });
  }


  function updateItem(id,payload){
    const index = items.value.findIndex(i => i.id === id);

    if(index !== -1){
      items.value[index] = {
        ...items.value[index],
        ...payload
      }
    }
  }

  return {
    items,
    loading,
    error,
    fetchItems,
    deleteItem,
    addItem,
    updateItem
  };
}
