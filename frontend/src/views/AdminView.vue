<template>
  <div class="container">
    <HomeButton />
    <h2>ADMIN</h2>

    <!-- Add -->
    <h3>Add Admin</h3>
    <form @submit.prevent="addAdmin">
      <input v-model="newAdmin.firstName" placeholder="First Name" />
      <input v-model="newAdmin.lastName" placeholder="Last Name" />
      <input v-model="newAdmin.adminId" placeholder="Admin ID" />
      <input v-model="newAdmin.department" placeholder="Department" />
      <button type="submit">Add Admin</button>
    </form>

    <hr />

    <!-- Update -->
    <h3>Update Admin</h3>
    <form @submit.prevent="updateAdmin">
      <input v-model="updateAdminData.adminId" placeholder="Admin ID (to update)" />
      <input v-model="updateAdminData.firstName" placeholder="New First Name" />
      <input v-model="updateAdminData.lastName" placeholder="New Last Name" />
      <input v-model="updateAdminData.department" placeholder="New Department" />
      <button type="submit">Update Admin</button>
    </form>

    <hr />

    <!-- Delete -->
    <h3>Delete Admin</h3>
    <form @submit.prevent="deleteAdmin">
      <input v-model="deleteId" placeholder="Admin ID to delete" />
      <button type="submit">Delete Admin</button>
    </form>

    <hr />

    <!-- Admin List -->
    <h3>Admin List</h3>
    <table border="1" cellpadding="5">
      <thead>
        <tr>
          <th>Admin ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Department</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="a in admins" :key="a.adminid">
          <td>{{ a.adminid }}</td>
          <td>{{ a.firstname }}</td>
          <td>{{ a.lastname }}</td>
          <td>{{ a.department }}</td>
        </tr>
      </tbody>
    </table>

    <p style="color:red">{{ error }}</p>
  </div>
</template>

<script setup>
import HomeButton from '@/components/HomeButton.vue'
import { ref, onMounted } from 'vue'

const newAdmin = ref({ firstName: '', lastName: '', adminId: '', department: '' })
const updateAdminData = ref({ firstName: '', lastName: '', adminId: '', department: '' })
const deleteId = ref('')
const error = ref('')
const admins = ref([])

async function fetchAdmins() {
  const res = await fetch('/api/getAdmins')
  admins.value = await res.json()
}

// Add admin with validation + duplicate check
async function addAdmin() {
  error.value = ''
  if (!newAdmin.value.firstName || !newAdmin.value.lastName || !newAdmin.value.adminId || !newAdmin.value.department) {
    error.value = "Please fill out all fields before adding an admin."
    return
  }

  // check for duplicate adminId
  if (admins.value.some(a => a.adminid === newAdmin.value.adminId)) {
    error.value = "Admin ID already exists. Please use a unique ID."
    return
  }

  await fetch('/api/postAdmin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(newAdmin.value)
  })
  await fetchAdmins()

  // clear form
  newAdmin.value = { firstName: '', lastName: '', adminId: '', department: '' }
}

// Update admin with validation
async function updateAdmin() {
  error.value = ''
  if (!updateAdminData.value.adminId || !updateAdminData.value.firstName || !updateAdminData.value.lastName || !updateAdminData.value.department) {
    error.value = "Please fill out all fields before updating an admin."
    return
  }

  const res = await fetch(`/api/putAdmin/${updateAdminData.value.adminId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(updateAdminData.value)
  })
  if (res.status === 404) {
    error.value = "Admin not found. Please check the Admin ID."
  }

  await fetchAdmins()
  updateAdminData.value = { firstName: '', lastName: '', adminId: '', department: '' }
}

// Delete admin with validation
async function deleteAdmin() {
  error.value = ''
  if (!deleteId.value) {
    error.value = "Please enter an Admin ID to delete."
    return
  }

  const res = await fetch(`/api/deleteAdmin/${deleteId.value}`, { method: 'DELETE' })
  if (res.status === 404) {
    error.value = "Admin not found. Please check the Admin ID."
  }

  await fetchAdmins()
  deleteId.value = ''
}

onMounted(fetchAdmins)
</script>