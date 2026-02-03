<script setup>

//vue
import { onMounted, ref, computed } from "vue";

//composables
import { useItems } from "@/composables/useItems";

//components
import ConfirmDialog from "@/Components/ConfirmDialog.vue";
import FormDialog from "@/Components/FormDialog.vue";
import TableControls from "@/Components/TableControls.vue";
import TableGrouping from "@/Components/TableGrouping.vue";

//router
import { useRouter } from "vue-router";
const router = useRouter();

function goToDetailPage(id) {
  router.push(`/items/${id}`);
}


function NavigateToChartPage(){
  router.push("/chart");
}




const { items, loading, error, fetchItems, deleteItem, addItem, updateItem } =
  useItems();

const DialogOpen = ref(false);
const DialogId = ref(null);

function DialogBox(id) {
  DialogOpen.value = true;
  DialogId.value = id;
}

function confirmDelete() {
  deleteItem(DialogId.value);
  DialogOpen.value = false;
  DialogId.value = null;
}

function cancelDelete() {
  DialogOpen.value = false;
  DialogId.value = null;
}





const showForm = ref(false);

function openForm() {
  showForm.value = true;
}

function closeForm() {
  showForm.value = false;
  isEditMode.value = false;
  selectedItem.value = null;
}

function handleSubmit(data) {
  if (isEditMode.value) {
    updateItem(selectedItem.value.id, data);
  } else {
    addItem(data);
  }

  closeForm();
}





const isEditMode = ref(false);
const selectedItem = ref(null);

function openEditForm(item) {
  selectedItem.value = { ...item };
  isEditMode.value = true;
  showForm.value = true;
}






const searchText = ref("");
const sortOption = ref("");


const filteredItems = computed(() => {
  let list = [...items.value];

  if (searchText.value) {
    const q = searchText.value.toLowerCase();
    list = list.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }

  if (sortOption.value) {
    const [field, order] = sortOption.value.split("-");

    list.sort((a, b) => {
      if (typeof a[field] === "string") {
        return order === "asc"
          ? a[field].localeCompare(b[field])
          : b[field].localeCompare(a[field]);
      }

      return order === "asc" ? a[field] - b[field] : b[field] - a[field];
    });
  }

  return list;
});





const groupBy = ref("");

const groupedItems = computed(() => {
  if (!groupBy.value) return null;

  const groups = {};

  filteredItems.value.forEach((item) => {
    let key;

    if (groupBy.value === "category") {
      key = item.category;
    }

    if (groupBy.value === "stock") {
      key = item.stock;
    }

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(item);
  });

  return groups;
});






onMounted(() => {
  fetchItems();
});
</script>






<template>
  <div>
    <h2 class="itemsListTitle">
      Items List
    </h2>
    <div v-if="loading">
      Loading....
    </div>
    <div v-if="error">
      Error: {{ error.message }}
    </div>

    <div class="controls">
      <TableControls
        @update:search="searchText = $event"
        @update:sort="sortOption = $event"
      />

      <TableGrouping @update:group="groupBy = $event" />

      <button @click="openForm">
        Add Item
      </button>

      <button 
        class="chart"
        @click="NavigateToChartPage"
      >
        Chart Page
      </button>
    </div>

    <div v-if="groupBy && groupedItems">
      <div
        v-for="(group, groupName) in groupedItems"
        :key="groupName"
        class="group-section"
      >
        <h3>{{ groupName }} ({{ group.length }})</h3>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Price ($)</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="i in group" 
              :key="i.id"
              style="cursor: pointer"
              @click="goToDetailPage(i.id)"
            >
              <td>{{ i.id }}</td>
              <td>{{ i.title }}</td>
              <td>{{ i.category }}</td>
              <td>{{ i.price }}</td>
              <td>{{ i.stock }}</td>
              <td class="actionBtns">
                <button @click.stop="DialogBox(i.id)">
                  Delete
                </button>
                <button @click.stop="openEditForm(i)">
                  Edit
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <table v-else-if="!loading && items.length">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Category</th>
          <th>Price ($)</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="i in filteredItems"
          :key="i.id"
          style="cursor: pointer"
          @click="goToDetailPage(i.id)"
        >
          <td>{{ i.id }}</td>
          <td>{{ i.title }}</td>
          <td>{{ i.category }}</td>
          <td>{{ i.price }}</td>
          <td>{{ i.stock }}</td>
          <td class="actionBtns">
            <button @click.stop="DialogBox(i.id)">
              Delete
            </button>
            <button @click.stop="openEditForm(i)">
              Edit
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="!loading && !items.length">
      No items found.
    </p>
  </div>

  <ConfirmDialog
    :show="DialogOpen"
    message="Are you sure you want to delete this item?"
    @confirm="confirmDelete"
    @cancel="cancelDelete"
  />

  <FormDialog
    :show="showForm"
    :initial-data="isEditMode ? selectedItem : undefined"
    :title="isEditMode ? 'Edit Item' : 'Add Item'"
    @submit="handleSubmit"
    @cancel="closeForm"
  />
</template>






<style scoped>
.itemsListTitle {
  padding: 12px;
  text-decoration: underline;
}

table {
  width: 100%;
  margin-top: 12px;
  border: 1px solid black;
  padding: 6px;
}

th,
td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: center;
}

th {
  background-color: #f9f9f9;
}

.dialog button {
  margin: 3px;
}

.actionBtns button {
  margin: 2px;
  border-radius: 4px;
  border: 1px solid black;
}

.controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-right: 12px;
}

.controls button {
  padding: 6px;
  background-color: white;
  border: 1px solid black;
  border-radius: 4px;
}

tr:hover {
  background-color: oldlace;
}

.chart{
  color: red;
  font-weight: bold;
  cursor: pointer;
}

.chart:hover{
  transform: scale(1.2);
  transition-duration: 400ms;
}
</style>
