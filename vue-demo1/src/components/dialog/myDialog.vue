<script setup lang="ts">
import { ref } from 'vue'
import AddApplication from '../addApplication.vue'
import MyDivider from '../myDivider.vue'
import MyButton from '../myButton.vue'

const props = defineProps({
  title: String,
  content: String,
  visible: Boolean,
  width: String,
  height: String,
})

const addApp = ref(AddApplication)
const emit = defineEmits(['confirm', 'cancel'])

const handleConfirm = () => {
  const addAppRef = addApp.value
  addAppRef.handleAdd()
  emit('confirm')
}
const handleCancel = () => {
  emit('cancel')
}
</script>

<template>
  <div class="cover" v-if="props.visible">
    <div class="content" :style="{ width: props.width, height: props.height }">
      <h3 class="title">{{ props.title }}</h3>
      <MyDivider />
      <div class="body">{{ props.content }} <AddApplication ref="addApp"></AddApplication></div>

      <MyDivider />
      <div class="button">
        <MyButton type="agree" @click="handleConfirm">确认</MyButton>
        <MyButton type="common" @click="handleCancel">取消</MyButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

.content {
  width: 400px;
  height: 300px;
  background-color: #fff;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.title {
  padding: 20px;
  text-align: center;
}

.body {
  padding: 20px;
  margin-bottom: auto;
}

.button {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  padding: 20px;
  gap: 15px;
}
</style>
