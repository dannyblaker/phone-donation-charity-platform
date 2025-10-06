<template>
  <div class="signup-page">
    <div class="signup-container">
      <div class="signup-card">
        if (signUpError) { error.value = (signUpError as any).message } else if (data?.user) {
        <h1 class="signup-title">Join PhoneDonate</h1>
        <p class="signup-subtitle">Start making a difference today</p>

        <form @submit.prevent="handleSignUp" class="signup-form">
          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              v-model="email"
              type="email"
              required
              class="form-input"
              placeholder="Enter your email"
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              required
              minlength="6"
              class="form-input"
              placeholder="Enter your password (min 6 characters)"
            />
          </div>

          <div class="form-group">
            <label for="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              required
              class="form-input"
              placeholder="Confirm your password"
            />
          </div>

          <button
            type="submit"
            :disabled="authStore.loading || !isFormValid"
            class="btn btn-primary btn-full"
          >
            {{ authStore.loading ? "Creating Account..." : "Create Account" }}
          </button>

          <div v-if="error" class="error-message">
            {{ error }}
          </div>

          <div v-if="success" class="success-message">
            {{ success }}
          </div>
        </form>

        <div class="signup-footer">
          <p>
            Already have an account?
            <RouterLink to="/login" class="link">Sign in here</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const error = ref("");
const success = ref("");

const isFormValid = computed(() => {
  return (
    email.value &&
    password.value &&
    confirmPassword.value &&
    password.value === confirmPassword.value &&
    password.value.length >= 6
  );
});

const handleSignUp = async () => {
  error.value = "";
  success.value = "";

  if (password.value !== confirmPassword.value) {
    error.value = "Passwords do not match";
    return;
  }

  const { data, error: signUpError } = await authStore.signUp(email.value, password.value);

  if (signUpError) {
    error.value = (signUpError as any).message || "Signup failed";
  } else if (data?.user) {
    success.value =
      "Account created successfully! Please check your email to confirm your account.";
    setTimeout(() => {
      router.push("/login");
    }, 3000);
  }
};
</script>

<style scoped>
.signup-page {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.signup-container {
  width: 100%;
  max-width: 400px;
}

.signup-card {
  background: white;
  padding: 2.5rem;
  border-radius: 1rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
}

.signup-title {
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.signup-subtitle {
  text-align: center;
  color: #6b7280;
  margin-bottom: 2rem;
}

.signup-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 600;
  color: #374151;
}

.form-input {
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #2563eb;
}

.btn {
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 0.5rem;
  transition: all 0.2s;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.btn-primary {
  background-color: #2563eb;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-full {
  width: 100%;
}

.error-message {
  color: #ef4444;
  font-size: 0.875rem;
  padding: 0.5rem;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 0.375rem;
}

.success-message {
  color: #059669;
  font-size: 0.875rem;
  padding: 0.5rem;
  background-color: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 0.375rem;
}

.signup-footer {
  margin-top: 2rem;
  text-align: center;
  color: #6b7280;
}

.link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
}

.link:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .signup-card {
    padding: 2rem;
    margin: 1rem;
  }

  .signup-title {
    font-size: 1.75rem;
  }
}
</style>
