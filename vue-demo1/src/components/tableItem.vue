<script setup lang="ts">
import { type PropType } from 'vue'
import MyButton from './myButton.vue'

interface NameInfo {
  name: string
  kind: string
  date: string
  other: string
  type: string
  reason: string
  money: string
}

interface ApplyInfo {
  user: string
  time: string
}

interface ApproverInfo {
  user: string
  time: string
}

interface TableItem {
  id: number
  isCheck: boolean
  state: string
  type: string
  nameInfo: NameInfo
  num: string
  apply: ApplyInfo
  Approver: ApproverInfo
}

const { item } = defineProps({
  item: {
    type: Object as PropType<TableItem>,
    required: true,
  },
})

defineEmits([
  'handleAdd',
  'handleAgree',
  'handleDelete',
  'handleReject',
  'openDetail',
  'changeChecked',
])
</script>

<template>
  <tr>
    <td>
      <input
        type="checkbox"
        :checked="item.isCheck"
        @click.stop="$emit('changeChecked', item.id)"
      />
    </td>
    <td>
      <div class="name">
        {{ item.nameInfo.name
        }}<span
          class="tip"
          :class="
            item.state === 'reviewing'
              ? 'reviewing'
              : item.state === 'completed'
                ? 'completed'
                : 'rejected'
          "
          >{{
            item.state === 'reviewing' ? '审批中' : item.state === 'completed' ? '已完成' : '已驳回'
          }}</span
        >
      </div>
      <div class="item" v-popover>
        <span class="title">{{ item.type === 'buy' ? '申请品类：' : '费用类型：' }}</span
        >{{ item.type === 'buy' ? item.nameInfo.kind : item.nameInfo.type }}
      </div>
      <div class="item">
        <span class="title">{{ item.type === 'buy' ? '期望交付日期：' : '申请事由：' }}</span
        >{{ item.type === 'buy' ? item.nameInfo.date : item.nameInfo.reason }}
      </div>
      <div class="item">
        <span class="title">{{ item.type === 'buy' ? '附件：' : '总费用金额：' }}</span
        >{{ item.type === 'buy' ? item.nameInfo.other : item.nameInfo.money }}
      </div>
    </td>
    <td>{{ item.num }}</td>
    <td>
      <div>{{ item.apply.user }}</div>
      <div>{{ item.apply.time }}</div>
    </td>
    <td>
      <div>{{ item.Approver.user ? item.Approver.user : '-' }}</div>
      <div>{{ item.Approver.time ? item.Approver.time : '-' }}</div>
    </td>
    <td class="btn">
      <MyButton type="rejected" @click.stop="$emit('handleReject', item.id)">驳回</MyButton>
      <MyButton type="agree" @click.stop="$emit('handleAgree', item.id)">同意</MyButton>
      <span class="open" @click.stop="$emit('openDetail', $event)">⠇</span>
      <div class="detail">
        <MyButton type="agree" @click.stop="$emit('handleAdd')">新增</MyButton>
        <MyButton type="rejected" @click.stop="$emit('handleDelete', item.id)">删除</MyButton>
      </div>
    </td>
  </tr>
</template>

<style scoped>
tr {
  display: flex;
  align-items: center;
  padding: 5px 10px;
  gap: 20px;
  text-align: left;
  border-top: 1px solid #ccc;
}

tr:hover {
  background-color: #f6f8fb;
}

.tip {
  background-color: #deebfc;
  border-radius: 5px;
  font-size: 12px;
  padding: 2px 5px;
  color: #409eff;
  margin-left: 10px;
  line-height: 32px;
}

.reviewing {
  background-color: #deebfc;
  color: #409eff;
}

.completed {
  background-color: #67c23a;
  color: #fff;
}

.rejected {
  background-color: #f56c6c;
  color: #fff;
}

td:nth-child(n + 2) {
  width: 200px;
}

td:first-child {
  align-self: flex-start;
  font-size: 16px;
}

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
</style>
