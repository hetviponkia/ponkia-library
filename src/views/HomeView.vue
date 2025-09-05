<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-8 offset-md-2">
        <h1 class="text-center">User Information Form</h1>
        <form @submit.prevent="submitForm">
          <div class="row row-cols-1 row-cols-sm-2 g-3 mb-3">
            <div class="col">
              <label for="username" class="form-label">Username</label>
              <input type="text" class="form-control" id="username" 
              @blur="() => validateName(true)"
              @input="() => validateName(false)"
              v-model="formData.username">
              <div v-if="errors.username" class="text-danger">{{ errors.username }}</div>
            </div>
            <div class="col">
              <label for="gender" class="form-label">Gender</label>
              <select class="form-select" id="gender"
              v-model="formData.gender"
              @blur="() => validateGender(true)"
              @change="() => validateGender(false)">
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              <div v-if="errors.gender" class="text-danger">{{ errors.gender }}</div>
            </div>
            <div class="col">
              <label for="password" class="form-label">Password</label>
              <input type="password" class="form-control" id="password" 
              @blur="() => validatePassword(true)" 
              @input="() => validatePassword(false)" 
              v-model="formData.password"/>
              <div v-if="errors.password" class="text-danger">{{ errors.password }}</div>
            </div>
            <div class="col-md-6 col-sm-6">
              <label for="confirm-password" class="form-label">Confirm password</label>
              <input type="password" class="form-control" id="confirm-password"
              v-model="formData.confirmPassword"
              @blur="() => validateConfirmPassword(true)"/>
              <div v-if="errors.confirmPassword" class="text-danger">{{ errors.confirmPassword }}</div>
            </div>
          </div>
          <div class="col d-flex align-items-center">
            <div class="col">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" id="isAustralian" v-model="formData.isAustralian">
                <label class="form-check-label" for="isAustralian">Australian Resident?</label>
                <div v-if="errors.resident" class="text-danger">{{ errors.resident }}</div>
              </div>
            </div>
          </div>
          <div class="col-12 mt-3">
            <label for="reason" class="form-label">Reason for joining</label>
            <textarea class="form-control" id="reason" rows="3"
            v-model="formData.reason"
            @blur="() => validateReason(true)"
            @input="onReasonInput"></textarea>
            <div v-if="errors.reason" class="text-danger">{{ errors.reason }}</div>
            <div v-if="friendMsg" class="text-success">{{ friendMsg }}</div>
          </div>
          <div class="mb-3">
            <label for="reason" class="form-label">Suburb</label>
            <input type="text" class="form-control" id="suburb" v-bind:value="formData.suburb" />
          </div>
          <div class="text-center mt-3">
            <button type="submit" class="btn btn-primary me-2">Submit</button>
            <button type="button" class="btn btn-secondary" @click="clearForm(true)">Clear</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <DataTable v-if="submittedCards.length"
           :value="submittedCards"
           class="mt-5"
           tableStyle="min-width: 50rem">
  <Column field="username" header="Username" />
  <Column field="password" header="Password" />
  <Column header="Australian Resident">
    <template #body="{ data }">
      {{ data.isAustralian ? 'Yes' : 'No' }}
    </template>
  </Column>
  <Column field="gender" header="Gender" />
  <Column field="reason" header="Reason for joining" />
</DataTable>



</template>


<script setup>
    import { ref } from 'vue';
    import DataTable from 'primevue/datatable';
    import Column from 'primevue/column';

    defineOptions({ name: 'UserForm' })
    const formData = ref({
        username: '',
        password: '',
        confirmPassword: '',
        isAustralian: false,
        reason: '',
        gender: '',
        suburb: 'Clayton'
      });



    const submittedCards = ref([]);

    const submitForm = () => {
      onReasonInput()
      validateName(true);
      validatePassword(true);
      validateConfirmPassword(true);
      validateGender(true);
      validateReason(true);
      if (!errors.value.username && 
          !errors.value.password && 
          !errors.value.confirmPassword && 
          !errors.value.resident &&
          !errors.value.gender &&
          !errors.value.reason){
        submittedCards.value.push({
            ...formData.value
          });
        clearForm();
      }
    };


    const clearForm = (wipeCards = false) => {
    formData.value = { username: '', password: '', confirmPassword: '', isAustralian: false, reason: '', gender: '' };
    errors.value = { username: null, password: null, confirmPassword: null, resident: null, gender: null, reason: null };
    friendMsg.value = ''
    if (wipeCards) submittedCards.value = [];
    };

    const errors = ref({
      username : null,
      password : null,
      resident : null,
      gender : null,
      reason : null,
    });

    const validateName = (blur) => {
      if (formData.value.username.length < 3) {
        if (blur) errors.value.username = "Name must be at least 3 characters";
      }
      else{
        errors.value.username = null;
      }
    }; 

    const validatePassword = (blur) => {
    const password = formData.value.password;
    const minLength = 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength) {
      if (blur) errors.value.password = `Password must be at least ${minLength} characters long.`;
    } else if (!hasUppercase) {
      if (blur) errors.value.password = "Password must contain at least one uppercase letter.";
    } else if (!hasLowercase) {
      if (blur) errors.value.password = "Password must contain at least one lowercase letter.";
    } else if (!hasNumber) {
      if (blur) errors.value.password = "Password must contain at least one number.";
    } else if (!hasSpecialChar) {
      if (blur) errors.value.password = "Password must contain at least one special character.";
    } else {
      errors.value.password = null;
    }
  };

const validateConfirmPassword = (blur) => {
  if (formData.value.password !== formData.value.confirmPassword) {
    if (blur) errors.value.confirmPassword = 'Passwords do not match.'
  } else {
    errors.value.confirmPassword = null
  }
}

const validateGender = (blur) => {
  if (!formData.value.gender) {
    if (blur) errors.value.gender = "Please select your gender.";
  } else {
    errors.value.gender = null;
  }
};

const validateReason = (blur) => {
  const txt = (formData.value.reason || "").trim();
  if (txt.length < 4) {
    if (blur) errors.value.reason = "Reason must be at least 4 characters.";
  } else {
    errors.value.reason = null;
  }
};

const friendMsg = ref('')

const onReasonInput = () => {
  validateReason(false)   // keep your existing validation
  const txt = formData.value.reason || ''
  // shows for 'friend' or 'friends' (case-insensitive)
  friendMsg.value = /\bfriends?\b/i.test(txt) ? 'Great to have a friend' : ''
}


</script>

<style scoped>
.card {
   border: 1px solid #ccc;
   border-radius: 10px;
   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
   }
   .card-header {
   background-color: #275FDA;
   color: white;
   padding: 10px;
   border-radius: 10px 10px 0 0;
   }
   .list-group-item {
   padding: 10px;
   }
</style>