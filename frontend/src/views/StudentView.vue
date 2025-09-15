<template>
  <div class="container">
    <HomeButton />
    <h2>Student Form</h2>
    <form @submit.prevent="submitStudent">
      <input v-model="student.firstName" placeholder="First Name" />
      <input v-model="student.lastName" placeholder="Last Name" />
      <input v-model="student.studentNumber" placeholder="Student Number" />
      <input v-model="student.section" placeholder="Section" />
      <button type="submit">Submit</button>
    </form>
    <p>{{ response }}</p>
  </div>
</template>

<script setup>
import HomeButton from '@/components/HomeButton.vue'
import { ref } from 'vue'

const student = ref({ firstName: '', lastName: '', studentNumber: '', section: '' })
const response = ref('')

async function submitStudent() {
  const params = new URLSearchParams(student.value).toString()
  const res = await fetch(`/api/getStudent?${params}`)
  response.value = await res.text()
}
</script>
