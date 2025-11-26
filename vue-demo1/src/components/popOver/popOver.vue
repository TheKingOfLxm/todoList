<script setup lang="ts">
import { ref } from 'vue'

const { props } = defineProps({
  props: Element,
})
const visible = ref(false)
props.addEventListener('mouseenter', () => {
  visible.value = true
})
props.addEventListener('mouseleave', () => {
  visible.value = false
})
const text = props.textContent
</script>

<template>
  <div class="popover" v-if="visible" @click.stop>
    <slot>{{ text }}</slot>
  </div>
</template>

<style scoped>
.popover {
  position: absolute;
  background-color: white;
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: 4px;
  box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px;
  padding: 4px;
  z-index: 999;
  margin-top: 5px;
  font-size: 14px;
}

.popover::before {
  content: '';
  position: absolute;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 6px;
  border-color: transparent transparent #fff transparent;
  bottom: 100%;
  left: 50%;
  transform: translate(-50%);
}
</style>
