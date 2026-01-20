<template>
  <div>
    <button @click="handleRequest">请求数据</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import request from '../request'

const handleRequest = async () => {
  try {
    const res = await request.post('/info', { id: 1 })
    console.log(res.data)
  } catch (error) {
    console.log(error)
  }
}

</script>