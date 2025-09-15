<template>
  <div class="container">
    <HomeButton />
    <h2>User Form</h2>
    <form @submit.prevent="submitUser">
      <input v-model="user.firstName" placeholder="First Name" />
      <input v-model="user.lastName" placeholder="Last Name" />
      <button type="submit">Submit</button>
    </form>
    <p>{{ response }}</p>
  </div>
</template>

<script setup>
import HomeButton from '@/components/HomeButton.vue'
import { ref } from 'vue'

const user = ref({ firstName: '', lastName: '' })
const response = ref('')

async function submitUser() {
  const params = new URLSearchParams(user.value).toString()
  const res = await fetch(`/api/getUser?${params}`)
  response.value = await res.text()
}
</script>