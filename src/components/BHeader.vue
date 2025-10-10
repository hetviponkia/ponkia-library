<template>
  <div class="container">
    <header class="d-flex justify-content-center py-3">
      <ul class="nav nav-pills">
        <li class="nav-item">
          <router-link to="/" class="nav-link" active-class="active">Home</router-link>
        </li>
        <!-- <li class="nav-item">
          <router-link to="/about" class="nav-link" active-class="active">About</router-link>
        </li> -->
        <!-- <li class="nav-item" v-if="!isAuthenticated">
          <router-link to="/login" class="nav-link">Login</router-link>
        </li> -->
        <!-- <li class="nav-item" v-else>
          <button class="nav-link" @click="onLogout">Logout</button>
        </li> -->
        <li class="nav-item">
          <router-link to="/FireLogin" class="nav-link">Firebase Login</router-link>
        </li>
        <!-- <li class="nav-item" v-else>
          <button class="nav-link" @click="onLogout">Logout</button>
        </li> -->
        <li class="nav-item">
          <router-link to="/FireSignup" class="nav-link" active-class="active">Firebase Signup</router-link>
        </li>
        <li class="nav-item" v-if="isAuthenticated">
          <span class="nav-link disabled">Role: {{ role || '...' }}</span>
        </li>
        <li class="nav-item">
          <router-link to="/addBook" class="nav-link" active-class="active">Add Book</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/GetBookCount" class="nav-link" active-class="active">Get Book Count</router-link>
        </li>
      </ul>
    </header>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { isAuthenticated, logout, role, user } from '@/store/auth'

const router = useRouter()
const onLogout = async () => {
  await logout()
  router.push('/login') // or /FireLogin
}
</script>

