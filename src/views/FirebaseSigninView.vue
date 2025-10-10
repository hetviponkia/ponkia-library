<template>
  <h1>Sign in</h1>
  <p><input type="text" placeholder="Email" v-model = "email"/></p>
  <p><input type="password" placeholder="Password" v-model="password" /></p>
  <p><button @click="signin">Sign in via Firebase</button></p>
</template>

<script setup>
import { ref } from 'vue'
import { auth } from '@/firebase/init'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

const signin = async () => {
  try {
    const cred = await signInWithEmailAndPassword(auth, email.value, password.value)
    console.log('Signed in:', cred.user.email)
    console.log('Current user:', auth.currentUser) // shown in console for screenshots
    router.push('/')
  } catch (error) {
    console.error(error.code, error.message)
  }
}
</script>
