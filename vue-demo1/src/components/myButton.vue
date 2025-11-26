<script setup lang="ts">
const props = defineProps({
  type: String,
})
</script>

<template>
  <button :class="props.type">
    <slot></slot>
  </button>
</template>

<style scoped>
button {
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
}

.agree {
  background-color: #409eff;
  color: white;
  border: none;
}

.rejected {
  background-color: #f56c6c;
  color: white;
  border: none;
}

.common {
  background-color: #fff;
  color: #000;
  border: 1px solid #ccc;
}
</style>
