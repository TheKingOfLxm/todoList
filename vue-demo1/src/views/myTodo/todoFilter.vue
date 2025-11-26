<script setup lang="ts">
import MyButton from '@/components/myButton.vue'
import MyDivider from '@/components/myDivider.vue'
import MyTable from '@/components/myTable.vue'
import { useTableStore } from '@/stores/table'
import { ref } from 'vue'
const tableData = useTableStore().tableData
const state = ref('all')
const stateValue = ref('all')

const handleCheckAll = () => {
  tableData.forEach((item) => {
    item.isCheck = true
  })
}
const handelSearch = () => {
  stateValue.value = state.value
}

const agreeChecked = () => {
  tableData.forEach((item) => {
    if (item.isCheck) {
      item.state = 'completed'
    }
  })
}

const handleReset = () => {
  state.value = 'all'
  stateValue.value = 'all'
}
</script>

<template>
  <div class="header">
    <div class="title">我的待办</div>
    <div class="filter">
      <div class="filter-item">
        <span class="filter-item-label">待办类型</span>
        <select name="" id="" class="filter-select" v-model="state">
          <option value="all">全部</option>
          <option value="reviewing">审批中</option>
          <option value="completed">已完成</option>
        </select>
      </div>
      <div class="filter-item">
        <span class="filter-item-label">类别</span>
        <select name="" id="" class="filter-select">
          <option value="1">类别1</option>
          <option value="2">类别2</option>
          <option value="3">类别3</option>
        </select>
      </div>
      <div class="filter-item">
        <span class="filter-item-label">主题</span>
        <input type="text" class="filter-input" placeholder="请输入" />
      </div>
      <div class="filter-item">
        <span class="filter-item-label">审批编号</span>
        <input type="text" class="filter-input" placeholder="请输入" />
      </div>
      <div class="filter-item">
        <span class="filter-item-label">申请人</span>
        <input type="text" class="filter-input" placeholder="请输入" />
      </div>
      <div class="filter-item">
        <span class="filter-item-label">申请时间</span>
        <input type="text" class="filter-input" placeholder="请输入" />
      </div>
      <div class="filter-item">
        <span class="filter-item-label">申请内容</span>
        <input type="text" class="filter-input" placeholder="请输入" />
      </div>
      <div class="filter-item">
        <span class="filter-item-label">认领状态</span>
        <select name="" id="" class="filter-select">
          <option value="1">状态1</option>
          <option value="2">状态2</option>
          <option value="3">状态3</option>
        </select>
      </div>
    </div>
    <div class="search">
      <MyButton type="agree" @click="handelSearch">搜索</MyButton>
      <MyButton type="common" @click="handleReset">重置</MyButton>
    </div>
  </div>
  <MyDivider />
  <div class="content">
    <div class="button-group">
      <MyButton @click="handleCheckAll" type="agree">全选</MyButton>
      <MyButton type="agree" @click="agreeChecked">批量同意</MyButton>
    </div>
  </div>
  <div class="table-container">
    <div class="table"><MyTable :stateValue></MyTable></div>
  </div>
</template>

<style scoped>
.header {
  width: 100%;
  background-color: #fff;
  padding: 30px 20px;
}

.title {
  font-size: 20px;
  color: #000;
}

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
  width: calc(25% - 15px);
}

.filter-item-label {
  text-align: end;
  width: 70px;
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

.search {
  display: flex;
  justify-content: flex-end;
  gap: 20px;
}

.content {
  padding: 30px 20px;
}

.button-group {
  display: flex;
  gap: 15px;
}

.table-container {
  padding: 0 20px;
}

.table {
  border: 1px solid #ccc;
  max-height: 500px;
  overflow: hidden;
  overflow-y: auto;
}
</style>
