<template>
  <div class="container">
    <HomeButton />
    <h2>STUDENT</h2>

    <!-- Add -->
    <h3>Add Student</h3>
    <form @submit.prevent="addStudent">
      <input v-model="newStudent.firstName" placeholder="First Name" />
      <input v-model="newStudent.lastName" placeholder="Last Name" />
      <input v-model="newStudent.studentNumber" placeholder="Student Number" />
      <input v-model="newStudent.course" placeholder="Course" />
      <button type="submit">Add Student</button>
    </form>

    <hr />

    <!-- Update -->
    <h3>Update Student</h3>
    <form @submit.prevent="updateStudent">
      <input v-model="updateStudentData.studentNumber" placeholder="Student Number (to update)" />
      <input v-model="updateStudentData.firstName" placeholder="New First Name" />
      <input v-model="updateStudentData.lastName" placeholder="New Last Name" />
      <input v-model="updateStudentData.course" placeholder="New Course" />
      <button type="submit">Update Student</button>
    </form>

    <hr />

    <!-- Delete -->
    <h3>Delete Student</h3>
    <form @submit.prevent="deleteStudent">
      <input v-model="deleteNumber" placeholder="Student Number to delete" />
      <button type="submit">Delete Student</button>
    </form>

    <hr />

    <!-- Student List -->
    <h3>Student List</h3>
    <table border="1" cellpadding="5">
      <thead>
        <tr>
          <th>Student Number</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Course</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="s in students" :key="s.studentnumber">
          <td>{{ s.studentnumber }}</td>
          <td>{{ s.firstname }}</td>
          <td>{{ s.lastname }}</td>
          <td>{{ s.course }}</td>
        </tr>
      </tbody>
    </table>

    <p style="color:red">{{ error }}</p>
  </div>
</template>

<script setup>
import HomeButton from '@/components/HomeButton.vue'
import { ref, onMounted } from 'vue'

const newStudent = ref({ firstName: '', lastName: '', studentNumber: '', course: '' })
const updateStudentData = ref({ firstName: '', lastName: '', studentNumber: '', course: '' })
const deleteNumber = ref('')
const error = ref('')
const students = ref([])

async function fetchStudents() {
  const res = await fetch('/api/getStudents')
  students.value = await res.json()
}

// Add student with validation + duplicate check
async function addStudent() {
  error.value = ''
  if (!newStudent.value.firstName || !newStudent.value.lastName || !newStudent.value.studentNumber || !newStudent.value.course) {
    error.value = "Please fill out all fields before adding a student."
    return
  }

  if (students.value.some(s => s.studentnumber === newStudent.value.studentNumber)) {
    error.value = "Student Number already exists. Please use a unique number."
    return
  }

  await fetch('/api/postStudent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(newStudent.value)
  })
  await fetchStudents()
  newStudent.value = { firstName: '', lastName: '', studentNumber: '', course: '' }
}

// Update student with validation
async function updateStudent() {
  error.value = ''
  if (!updateStudentData.value.studentNumber || !updateStudentData.value.firstName || !updateStudentData.value.lastName || !updateStudentData.value.course) {
    error.value = "Please fill out all fields before updating a student."
    return
  }

  const res = await fetch(`/api/putStudent/${updateStudentData.value.studentNumber}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(updateStudentData.value)
  })
  if (res.status === 404) {
    error.value = "Student not found. Please check the Student Number."
  }

  await fetchStudents()
  updateStudentData.value = { firstName: '', lastName: '', studentNumber: '', course: '' }
}

// Delete student with validation
async function deleteStudent() {
  error.value = ''
  if (!deleteNumber.value) {
    error.value = "Please enter a Student Number to delete."
    return
  }

  const res = await fetch(`/api/deleteStudent/${deleteNumber.value}`, { method: 'DELETE' })
  if (res.status === 404) {
    error.value = "Student not found. Please check the Student Number."
  }

  await fetchStudents()
  deleteNumber.value = ''
}

onMounted(fetchStudents)
</script>