<script setup lang="ts"></script>

<template>
  <div class="header">
    <div class="header-left">我的事项 > 我的待办</div>
    <div class="header-right">
      <div>进入后台管理系统</div>
      <div>帮助中心</div>
      <div>简体</div>
      <div>123456789@example.com</div>
    </div>
  </div>
</template>

<style scoped>
.header {
  padding: 10px 20px;
  width: 100%;
  background-color: #ebeef3;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  font-size: 14px;
  color: #666;
}

.header-right {
  display: flex;
  gap: 50px;
  font-size: 14px;
  color: #000;
}
</style>
