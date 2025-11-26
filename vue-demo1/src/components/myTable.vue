<script setup lang="ts">
import { useTableStore } from '@/stores/table'
import { computed } from 'vue'
import showDialog from './dialog/showDialog'
import TableItem from './tableItem.vue'

const tableData = useTableStore().tableData
const { stateValue } = defineProps({ stateValue: String || 'all' })

const filter = computed(() => {
  if (stateValue === 'all') return tableData
  return tableData.filter((item) => item.state === stateValue)
})

const checkAll = computed({
  get() {
    if (!filter.value.length) return false
    return filter.value.every((item) => item.isCheck)
  },
  set(value) {
    filter.value.forEach((item) => {
      item.isCheck = value
    })
  },
})

const openDetail = (e: Event) => {
  const target = e.target as HTMLElement
  const detail = target.nextElementSibling as HTMLElement
  if (detail.style.display === '' || detail.style.display === 'none') {
    detail.style.display = 'flex'
  } else {
    detail.style.display = 'none'
  }
}

const handleAdd = () => {
  showDialog({
    title: '新增',
    content: '',
    visible: true,
    width: '800px',
    height: '600px',
  })
}
const handleDelete = (id: number) => {
  tableData.splice(
    tableData.findIndex((item) => item.id === id),
    1,
  )
}

const handleAgree = (id: number) => {
  const index = tableData.findIndex((item) => item.id === id)
  const item = tableData[index] as { state: string }
  item.state = 'completed'
}

const handleReject = (id: number) => {
  const index = tableData.findIndex((item) => item.id === id)
  const item = tableData[index] as { state: string }
  item.state = 'rejected'
}

const changeChecked = (id: number) => {
  console.log(111)

  const index = tableData.findIndex((item) => item.id === id)
  const item = tableData[index] as { isCheck: boolean }

  item.isCheck = !item.isCheck
}
</script>

<template>
  <table>
    <thead>
      <tr>
        <th><input type="checkbox" v-model="checkAll" /></th>
        <th>名称信息</th>
        <th>审批编号</th>
        <th>申请人/申请时间</th>
        <th>上个审批人/上个审批时间</th>
        <th>操作</th>
      </tr>
    </thead>
    <TransitionGroup name="table" tag="tbody">
      <TableItem
        v-for="item in filter"
        :key="item.id"
        :item="item"
        @handle-add="handleAdd"
        @handle-delete="handleDelete"
        @handle-agree="handleAgree"
        @handle-reject="handleReject"
        @open-detail="openDetail"
        @change-checked="changeChecked"
        @click="changeChecked(item.id)"
      ></TableItem>
    </TransitionGroup>
  </table>
</template>

<style scoped>
table {
  width: 100%;
  font-size: 14px;
}

tr {
  display: flex;
  align-items: center;
  padding: 5px 10px;
  gap: 20px;
  text-align: left;
}

tbody tr:hover {
  background-color: #f6f8fb;
}

th:nth-child(n + 3),
td:nth-child(n + 3) {
  width: 200px;
}

th:first-child,
td:first-child {
  align-self: flex-start;
  font-size: 16px;
}

th:nth-child(2),
td:nth-child(2) {
  margin-right: auto;
}

.name {
  font-size: 16px;
  font-weight: 600;
}

.item {
  color: #666;
}

.title {
  color: #000;
  font-weight: 500;
}

.btn {
  position: relative;
  display: flex;
  gap: 15px;
}

.open {
  cursor: pointer;
  line-height: 35px;
  color: #666;
  font-size: 18px;
}

.detail {
  display: none;
  position: absolute;
  right: 0;
  bottom: -50px;
  background-color: #fff;
  border: 1px solid #ccc;
  padding: 5px;
  border-radius: 5px;
  gap: 15px;
}

.table-enter-active,
.table-leave-active {
  transition: all 0.5s;
}

.table-enter-from,
.table-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>
