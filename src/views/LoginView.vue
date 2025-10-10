<template>
  <div class="container mt-3">
    <h1 class="mb-4">Login Here!</h1>

    <form class="row" @submit.prevent="onSubmit">
      <div class="col">
        <label class="form-label">Username</label>
        <input class="form-control" v-model="username" autocomplete="username" />
      </div>
      <div class="col-12 mt-3">
        <label class="form-label">Password</label>
        <input type="password" class="form-control" v-model="password" autocomplete="current-password" />
      </div>
      <div class="col-12 mt-3">
        <button class="btn btn-primary" type="submit">Login</button>
        <span v-if="err" class="text-danger ms-3">Invalid credentials.</span>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { login } from '../store/auth'

const router = useRouter()
const route = useRoute()
const username = ref('')
const password = ref('')
const err = ref(false)

const onSubmit = async () => {
  try {
    await login(email.value, password.value)   // await the async call
    router.push(route.query.redirect || '/')
  } catch (e) {
    err.value = e?.message || 'Invalid credentials.'
  }
}
</script>
