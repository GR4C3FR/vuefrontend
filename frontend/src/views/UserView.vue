<template>
  <div class="container">
    <HomeButton />
    <h2>USER</h2>

    <!-- Add -->
    <h3>Add User</h3>
    <form @submit.prevent="addUser">
      <input v-model="newUser.firstName" placeholder="First Name" />
      <input v-model="newUser.lastName" placeholder="Last Name" />
      <input v-model="newUser.userId" placeholder="User ID" />
      <button type="submit">Add User</button>
    </form>

    <hr />

    <!-- Update -->
    <h3>Update User</h3>
    <form @submit.prevent="updateUser">
      <input v-model="updateUserData.userId" placeholder="User ID (to update)" />
      <input v-model="updateUserData.firstName" placeholder="New First Name" />
      <input v-model="updateUserData.lastName" placeholder="New Last Name" />
      <button type="submit">Update User</button>
    </form>

    <hr />

    <!-- Delete -->
    <h3>Delete User</h3>
    <form @submit.prevent="deleteUser">
      <input v-model="deleteId" placeholder="User ID to delete" />
      <button type="submit">Delete User</button>
    </form>

    <hr />

    <!-- User List -->
    <h3>User List</h3>
    <table border="1" cellpadding="5">
      <thead>
        <tr>
          <th>User ID</th>
          <th>First Name</th>
          <th>Last Name</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in users" :key="u.userid">
          <td>{{ u.userid }}</td>
          <td>{{ u.firstname }}</td>
          <td>{{ u.lastname }}</td>
        </tr>
      </tbody>
    </table>

    <p style="color:red">{{ error }}</p>
  </div>
</template>

<script setup>
import HomeButton from '@/components/HomeButton.vue'
import { ref, onMounted } from 'vue'

const newUser = ref({ firstName: '', lastName: '', userId: '' })
const updateUserData = ref({ firstName: '', lastName: '', userId: '' })
const deleteId = ref('')
const error = ref('')
const users = ref([])

async function fetchUsers() {
  const res = await fetch('/api/getUsers')
  users.value = await res.json()
}

// Add with validation
async function addUser() {
  error.value = ''
  if (!newUser.value.firstName || !newUser.value.lastName || !newUser.value.userId) {
    error.value = 'Please fill out all fields before adding a user.'
    return
  }

  if (users.value.some(u => u.userid === newUser.value.userId)) {
    error.value = 'User ID already exists.'
    return
  }

  const res = await fetch('/api/postUser', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(newUser.value)
  })

  if (res.status === 201) {
    await fetchUsers()
    newUser.value = { firstName: '', lastName: '', userId: '' }
  } else {
    const txt = await res.text()
    error.value = txt
  }
}

// Update
async function updateUser() {
  error.value = ''
  if (!updateUserData.value.userId || !updateUserData.value.firstName || !updateUserData.value.lastName) {
    error.value = 'Please fill out all fields before updating a user.'
    return
  }

  const res = await fetch(`/api/putUser/${updateUserData.value.userId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(updateUserData.value)
  })

  if (res.status === 404) {
    error.value = 'User not found.'
  }

  await fetchUsers()
  updateUserData.value = { firstName: '', lastName: '', userId: '' }
}

// Delete
async function deleteUser() {
  error.value = ''
  if (!deleteId.value) {
    error.value = 'Please enter a User ID to delete.'
    return
  }

  const res = await fetch(`/api/deleteUser/${deleteId.value}`, { method: 'DELETE' })
  if (res.status === 404) {
    error.value = 'User not found.'
  }

  await fetchUsers()
  deleteId.value = ''
}

onMounted(fetchUsers)
</script>