import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useTableStore = defineStore('table', () => {
  const tableData = ref([
    {
      id: 1,
      isCheck: false,
      state: 'reviewing',
      type: 'buy',
      nameInfo: {
        name: '美国公司采购申请',
        kind: '阿拉啦啦啦啦啦啦啦啦',
        date: '2025-11-26',
        other: '',
        type: '11',
        reason: '111',
        money: '111',
      },
      num: '2025112300001',
      apply: { user: '张三', time: '2025-11-23 10:00:00' },
      Approver: { user: '', time: '' },
    },
    {
      id: 2,
      isCheck: false,
      state: 'reviewing',
      type: 'pay',
      nameInfo: {
        name: '预付款申请',
        kind: '1',
        date: '2025-11-26',
        other: '',
        type: '11',
        reason: '111',
        money: '111',
      },
      num: '2025112300001',
      apply: { user: '张三', time: '2025-11-23 10:00:00' },
      Approver: { user: '', time: '' },
    },
    {
      id: 3,
      isCheck: false,
      state: 'completed',
      type: 'pay',
      nameInfo: {
        name: '预付款申请',
        kind: '1',
        date: '2025-11-26',
        other: '',
        type: '11',
        reason: '111',
        money: '111',
      },
      num: '2025112300001',
      apply: { user: '张三', time: '2025-11-23 10:00:00' },
      Approver: { user: '', time: '' },
    },
  ])
  return {
    tableData,
  }
})
