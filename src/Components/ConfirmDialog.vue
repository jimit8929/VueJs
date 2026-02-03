<script setup>
    import { defineProps, defineEmits } from 'vue';

    const props = defineProps({
        show:{
            type:Boolean,
            required:true
        },
        message:{
            type:String,
            default:"Are you sure?"
        }
    })

    const emit = defineEmits(['confirm','cancel'])

    function onConfirm(){
        emit('confirm');
    }

    function onCancel(){
        emit('cancel');
    }

</script>





<template>
  <div
    v-if="show"
    class="overlay"
  >
    <div class="dialog">
      <p>{{ message }}</p>

      <div class="actions">
        <button @click="onConfirm">
          Yes
        </button>
        <button @click="onCancel">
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
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}

.dialog {
  background: white;
  padding: 1rem;
  border-radius: 6px;
  min-width: 250px;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 1rem;
}
</style>