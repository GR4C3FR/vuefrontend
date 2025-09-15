<template>
  <div class="home">
    <div class="content">
      <h1>BY CHARLES GARCIA</h1>
      <p>added PUT and DELETE in admin</p>

      <div class="buttons">
        <RouterLink to="/userPage"><button>User</button></RouterLink>
        <RouterLink to="/studentForm"><button>Student</button></RouterLink>
        <RouterLink to="/adminForm"><button>Admin</button></RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh; /* full screen height */
  text-align: center;
}

.content {
  max-width: 400px;
}

.buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
}
</style>