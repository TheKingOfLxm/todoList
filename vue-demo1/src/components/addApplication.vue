<script setup lang="ts">
import { useTableStore } from '@/stores/table'
import { ref } from 'vue'

const tableData = useTableStore().tableData
const name = ref('')
const state = ref('reviewing')
const num = ref('')
const applyUser = ref('')
const applyTime = ref('')
const approverUser = ref('')
const approverTime = ref('')

const handleAdd = () => {
  tableData.push({
    id: Date.now(),
    isCheck: false,
    state: state.value,
    type: 'pay',
    nameInfo: {
      name: name.value,
      kind: '1',
      date: '2025-11-26',
      other: '',
      type: '11',
      reason: '111',
      money: '111',
    },
    num: num.value,
    apply: { user: applyUser.value, time: applyTime.value },
    Approver: { user: approverUser.value, time: approverTime.value },
  })
}
defineExpose({ handleAdd })
</script>

<template>
  <div class="filter">
    <div class="filter-item">
      <span class="filter-item-label">主题</span>
      <input type="text" class="filter-input" placeholder="请输入" v-model="name" />
    </div>
    <div class="filter-item">
      <span class="filter-item-label">待办类型</span>
      <select name="" id="" class="filter-select" v-model="state">
        <option value="rejected">已驳回</option>
        <option value="reviewing">审批中</option>
        <option value="completed">已完成</option>
      </select>
    </div>
    <div class="filter-item">
      <span class="filter-item-label">审批编号</span>
      <input type="text" class="filter-input" placeholder="请输入" v-model="num" />
    </div>
    <div class="filter-item">
      <span class="filter-item-label">申请人</span>
      <input type="text" class="filter-input" placeholder="请输入" v-model="applyUser" />
    </div>
    <div class="filter-item">
      <span class="filter-item-label">申请时间</span>
      <input type="text" class="filter-input" placeholder="请输入" v-model="applyTime" />
    </div>
    <div class="filter-item">
      <span class="filter-item-label">上个审批人</span>
      <input type="text" class="filter-input" placeholder="请输入" v-model="approverUser" />
    </div>
    <div class="filter-item">
      <span class="filter-item-label">上个审批时间</span>
      <input type="text" class="filter-input" placeholder="请输入" v-model="approverTime" />
    </div>
  </div>
</template>

<style scoped>
.filter {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  padding-left: 30px;
  margin: 30px 0;
  color: #666;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  width: calc(50% - 30px);
}

.filter-item-label {
  text-align: end;
  width: 120px;
  overflow: hidden;
  white-space: nowrap;
}

.filter-select {
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 8px;
  outline: none;
  color: #666;
  cursor: pointer;
}

.filter-input {
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 9px;
  outline: none;
  color: #666;
}
</style>
