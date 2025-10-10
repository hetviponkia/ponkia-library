<template>
  <h1>Create an Account</h1>
  <p><input type="text" placeholder="Email" v-model = "email"/></p>
  <p><input type="password" placeholder="Password" v-model="password" /></p>
  <p><button @click="register">Save to Firebase</button></p>
</template>

<script setup>
import { ref } from 'vue'
import { auth, db } from '@/firebase/init'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

const register = async () => {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email.value, password.value)
    // default everyone to "user" role
    await setDoc(doc(db, 'users', cred.user.uid), {
      email: cred.user.email,
      role: 'user'
    })
    console.log('Firebase Register Successful!')
    router.push('/FireLogin')
  } catch (error) {
    console.error(error.code, error.message)
  }
}
</script>

