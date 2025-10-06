<template>
  <nav class="navbar">
    <div class="nav-container">
      <RouterLink to="/" class="nav-logo"> 📱 PhoneDonate </RouterLink>

      <div class="nav-links">
        <template v-if="!authStore.isAuthenticated">
          <RouterLink to="/login" class="nav-link">Login</RouterLink>
          <RouterLink to="/signup" class="nav-link nav-button">Sign Up</RouterLink>
        </template>

        <template v-else>
          <RouterLink to="/donate" class="nav-link">Donate</RouterLink>
          <RouterLink to="/my-donations" class="nav-link">My Donations</RouterLink>
          <RouterLink v-if="authStore.isAdmin" to="/admin" class="nav-link">Admin</RouterLink>
          <button @click="handleSignOut" class="nav-link nav-button logout-btn">Sign Out</button>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

const handleSignOut = async () => {
  await authStore.signOut();
  router.push("/");
};
</script>

<style scoped>
.navbar {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #2563eb;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.nav-link {
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.2s;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 1rem;
}

.nav-link:hover {
  color: #2563eb;
  background-color: #f3f4f6;
}

.nav-button {
  background-color: #2563eb;
  color: white;
}

.nav-button:hover {
  background-color: #1d4ed8;
  color: white;
}

.logout-btn {
  background-color: #ef4444;
}

.logout-btn:hover {
  background-color: #dc2626;
  color: white;
}

@media (max-width: 768px) {
  .nav-container {
    padding: 0 1rem;
  }

  .nav-links {
    gap: 0.5rem;
  }

  .nav-link {
    padding: 0.375rem 0.75rem;
    font-size: 0.875rem;
  }
}
</style>
