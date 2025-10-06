<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">Give Your Old Phone a New Purpose</h1>
        <p class="hero-subtitle">
          Help bridge the digital divide by donating your unused smartphones to those in need. Your
          old device could be someone's lifeline to education, employment, and connection.
        </p>
        <div class="hero-buttons">
          <RouterLink v-if="!authStore.isAuthenticated" to="/signup" class="btn btn-primary">
            Start Donating
          </RouterLink>
          <RouterLink v-else to="/donate" class="btn btn-primary"> Donate Now </RouterLink>
          <a href="#how-it-works" class="btn btn-secondary">Learn More</a>
        </div>
      </div>
      <div class="hero-image">
        <div class="phone-stack">
          <div class="phone phone-1">📱</div>
          <div class="phone phone-2">📱</div>
          <div class="phone phone-3">📱</div>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section id="how-it-works" class="how-it-works">
      <div class="container">
        <h2 class="section-title">How It Works</h2>
        <div class="steps">
          <div class="step">
            <div class="step-icon">👤</div>
            <h3>Sign Up</h3>
            <p>Create your free account to start the donation process</p>
          </div>
          <div class="step">
            <div class="step-icon">📝</div>
            <h3>Fill Details</h3>
            <p>Enter your phone's brand, model, and condition</p>
          </div>
          <div class="step">
            <div class="step-icon">🏷️</div>
            <h3>Get Code</h3>
            <p>Receive a unique donation code to attach to your device</p>
          </div>
          <div class="step">
            <div class="step-icon">📦</div>
            <h3>Send or Drop Off</h3>
            <p>Mail your device or drop it off at our location</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Impact Section -->
    <section class="impact">
      <div class="container">
        <h2 class="section-title">Your Impact</h2>
        <div class="impact-stats">
          <div class="stat">
            <div class="stat-number">1000+</div>
            <div class="stat-label">Phones Donated</div>
          </div>
          <div class="stat">
            <div class="stat-number">800+</div>
            <div class="stat-label">People Helped</div>
          </div>
          <div class="stat">
            <div class="stat-number">50+</div>
            <div class="stat-label">Communities Reached</div>
          </div>
        </div>
        <p class="impact-description">
          Every donated phone helps someone access job opportunities, educational resources,
          emergency services, and stay connected with family and friends.
        </p>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="cta">
      <div class="container">
        <h2>Ready to Make a Difference?</h2>
        <p>Join thousands of donors who have already made an impact</p>
        <RouterLink
          v-if="!authStore.isAuthenticated"
          to="/signup"
          class="btn btn-primary btn-large"
        >
          Get Started Today
        </RouterLink>
        <RouterLink v-else to="/donate" class="btn btn-primary btn-large">
          Donate Your Phone
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
</script>

<style scoped>
.home {
  min-height: 100vh;
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  display: flex;
  align-items: center;
  min-height: 70vh;
  max-width: 1200px;
  margin: 0 auto;
  gap: 4rem;
}

.hero-content {
  flex: 1;
}

.hero-title {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  line-height: 1.6;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-image {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.phone-stack {
  position: relative;
  width: 200px;
  height: 300px;
}

.phone {
  position: absolute;
  font-size: 4rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem;
  backdrop-filter: blur(10px);
  animation: float 3s ease-in-out infinite;
}

.phone-1 {
  top: 0;
  left: 0;
  animation-delay: 0s;
}

.phone-2 {
  top: 2rem;
  left: 2rem;
  animation-delay: 1s;
}

.phone-3 {
  top: 4rem;
  left: 4rem;
  animation-delay: 2s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* How It Works Section */
.how-it-works {
  padding: 4rem 2rem;
  background: white;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 3rem;
  color: #1f2937;
}

.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.step {
  text-align: center;
  padding: 2rem;
  border-radius: 1rem;
  background: #f8fafc;
  border: 2px solid #e2e8f0;
  transition: transform 0.2s;
}

.step:hover {
  transform: translateY(-5px);
  border-color: #667eea;
}

.step-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.step h3 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #1f2937;
}

.step p {
  color: #6b7280;
  line-height: 1.6;
}

/* Impact Section */
.impact {
  padding: 4rem 2rem;
  background: #f8fafc;
}

.impact-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.stat {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
}

.stat-number {
  font-size: 3rem;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1.25rem;
  color: #6b7280;
}

.impact-description {
  text-align: center;
  font-size: 1.25rem;
  color: #374151;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;
}

/* Call to Action */
.cta {
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.cta h2 {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.cta p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 0.5rem;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.btn-primary {
  background-color: #2563eb;
  color: white;
}

.btn-primary:hover {
  background-color: #1d4ed8;
}

.btn-secondary {
  background-color: transparent;
  color: white;
  border-color: white;
}

.btn-secondary:hover {
  background-color: white;
  color: #667eea;
}

.btn-large {
  padding: 1rem 3rem;
  font-size: 1.125rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding: 2rem 1rem;
  }

  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .phone-stack {
    width: 150px;
    height: 200px;
    margin-top: 2rem;
  }

  .phone {
    font-size: 2.5rem;
    padding: 0.5rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .steps {
    grid-template-columns: 1fr;
  }

  .impact-stats {
    grid-template-columns: 1fr;
  }

  .cta h2 {
    font-size: 2rem;
  }
}
</style>
