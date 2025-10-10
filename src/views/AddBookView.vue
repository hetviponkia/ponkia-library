<template>
  <div class="container py-3">
    <h1 class="display-6 mb-3">Add Book</h1>

    <div class="card shadow-sm mb-4">
      <div class="card-body">
        <form class="row g-2 align-items-center" @submit.prevent="addBook">
          <div class="col-12 col-md-4">
            <input v-model.trim="isbn" class="form-control" placeholder="ISBN" required />
          </div>
          <div class="col-12 col-md-6">
            <input v-model.trim="name" class="form-control" placeholder="Book Name" required />
          </div>
          <div class="col-12 col-md-2 d-grid">
            <button class="btn btn-primary">Add</button>
          </div>
        </form>
        <div v-if="msg" class="alert alert-success py-2 px-3 mt-3 mb-0">{{ msg }}</div>
      </div>
    </div>

    <BookList :refresh-key="refreshKey" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { db } from '@/firebase/init'
import { collection, addDoc } from 'firebase/firestore'
import BookList from '@/components/BookList.vue'

const isbn = ref('')
const name = ref('')
const msg = ref('')
const refreshKey = ref(0)

const addBook = async () => {
  const n = Number(isbn.value)
  if (Number.isNaN(n)) return alert('ISBN must be a number')
  await addDoc(collection(db, 'books'), { isbn: n, name: name.value })
  isbn.value = ''; name.value = '';
  msg.value = 'Book added!'
  refreshKey.value++
  setTimeout(() => (msg.value = ''), 1500)
}
</script>
