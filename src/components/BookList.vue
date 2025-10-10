<template>
  <div class="card shadow-sm">
    <div class="card-body">
      <h2 class="h5 mb-3">Books (ISBN > 1000)</h2>

      <div v-if="loading" class="text-muted">Loading…</div>

      <div v-else class="table-responsive">
        <table class="table align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th style="width:180px">ISBN</th>
              <th>Title</th>
              <th style="width:190px" class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in books" :key="b.id">
              <td class="fw-semibold">{{ b.isbn }}</td>
              <!-- 👇 Display book name as plain text instead of input -->
              <td>{{ b.name }}</td>
              <td class="text-end">
                <div class="btn-group">
                  <button class="btn btn-outline-primary btn-sm" @click="startEdit(b)">Edit</button>
                  <button class="btn btn-outline-danger btn-sm" @click="remove(b.id)">Delete</button>
                </div>
              </td>
            </tr>

            <!-- Inline editable row appears only when editing -->
            <tr v-if="editingBook">
              <td class="fw-semibold">{{ editingBook.isbn }}</td>
              <td>
                <input v-model="editingBook.editName" class="form-control" />
              </td>
              <td class="text-end">
                <div class="btn-group">
                  <button class="btn btn-success btn-sm" @click="updateName">Save</button>
                  <button class="btn btn-secondary btn-sm" @click="cancelEdit">Cancel</button>
                </div>
              </td>
            </tr>

            <tr v-if="books.length === 0">
              <td colspan="3" class="text-center text-muted py-4">No books yet.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { db } from '@/firebase/init'
import {
  collection, query, where, orderBy, getDocs,
  doc, updateDoc, deleteDoc
} from 'firebase/firestore'

const props = defineProps({ refreshKey: { type: Number, default: 0 } })
const books = ref([])
const loading = ref(false)
const editingBook = ref(null)

async function load() {
  loading.value = true
  const q = query(
    collection(db, 'books'),
    where('isbn', '>', 1000),
    orderBy('isbn', 'asc')
  )
  const snap = await getDocs(q)
  books.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
  loading.value = false
}

function startEdit(book) {
  editingBook.value = { ...book, editName: book.name }
}
function cancelEdit() {
  editingBook.value = null
}
async function updateName() {
  const b = editingBook.value
  if (!b || !b.editName.trim()) return
  await updateDoc(doc(db, 'books', b.id), { name: b.editName })
  const idx = books.value.findIndex(x => x.id === b.id)
  if (idx !== -1) books.value[idx].name = b.editName
  editingBook.value = null
}
async function remove(id) {
  await deleteDoc(doc(db, 'books', id))
  books.value = books.value.filter(x => x.id !== id)
}

onMounted(load)
watch(() => props.refreshKey, load)
</script>
