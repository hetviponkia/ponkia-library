<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-6 col-lg-5">
        <div class="card shadow-sm">
          <div class="card-body">
            <h1 class="h4 text-center mb-4">Book Counter</h1>

            <button
              class="btn btn-primary w-100"
              @click="getBookCount"
              :disabled="loading"
            >
              <span
                v-if="loading"
                class="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              {{ loading ? 'Getting count…' : 'Get Book Count' }}
            </button>

            <div class="mt-3" v-if="count !== null">
              <div class="alert alert-info mb-0" role="status">
                Total number of books: <strong>{{ count }}</strong>
              </div>
            </div>

            <div class="mt-3" v-if="error">
              <div class="alert alert-danger mb-0">
                {{ errorMessage }}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "BookCounter",
  data() {
    return {
      count: null,
      error: null,
      loading: false,
    };
  },
  computed: {
    errorMessage() {
      return (this.error && this.error.message) || String(this.error || "");
    },
  },
  methods: {
    async getBookCount() {
      this.loading = true;
      this.error = null;
      try {
        const res = await axios.get(
          "https://countbooks-kvhkhu7qua-uc.a.run.app",
          { timeout: 10000 }
        );
        this.count = res.data?.count ?? 0;
      } catch (err) {
        this.count = null;
        this.error = err;
        console.error("Error fetching book count:", err);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
