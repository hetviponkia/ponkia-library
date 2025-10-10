import { ref } from 'vue'
import { auth, db } from '@/firebase/init'        // make sure init.js exports these as named exports
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

export const user = ref(null)
export const role = ref(null)
export const isAuthenticated = ref(false)

// keep UI & console in sync with Firebase auth
onAuthStateChanged(auth, async (u) => {
  user.value = u
  isAuthenticated.value = !!u
  if (u) {
    const snap = await getDoc(doc(db, 'users', u.uid))
    role.value = snap.exists() ? (snap.data().role ?? 'user') : 'user'
    console.log('Auth state:', u.email, 'role:', role.value)
  } else {
    role.value = null
    console.log('Auth state: signed out; currentUser =', auth.currentUser) // <- will be null
  }
})

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return cred.user
}

export async function logout() {
  await signOut(auth)
}
