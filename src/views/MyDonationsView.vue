<template>
  <div class="my-donations-page">
    <div class="my-donations-container">
      <div class="page-header">
        <h1>My Donations</h1>
        <p>Track the status of your donated phones</p>
        <RouterLink to="/donate" class="btn btn-primary"> Donate Another Phone </RouterLink>
      </div>

      <div v-if="donationsStore.loading" class="loading">
        <div class="spinner"></div>
        <p>Loading your donations...</p>
      </div>

      <div v-else-if="donationsStore.donations.length === 0" class="empty-state">
        <div class="empty-icon">📱</div>
        <h2>No donations yet</h2>
        <p>You haven't donated any phones yet. Ready to make your first donation?</p>
        <RouterLink to="/donate" class="btn btn-primary"> Start Donating </RouterLink>
      </div>

      <div v-else class="donations-grid">
        <div v-for="donation in donationsStore.donations" :key="donation.id" class="donation-card">
          <div class="donation-header">
            <div class="phone-info">
              <h3>{{ donation.brand }} {{ donation.model }}</h3>
              <span class="condition">{{ donation.condition }} condition</span>
            </div>
            <div class="status-badge" :class="getStatusClass(donation.status)">
              {{ getStatusText(donation.status) }}
            </div>
          </div>

          <div class="donation-details">
            <div class="detail-item">
              <span class="label">Donation Code:</span>
              <span class="value code">{{ donation.unique_code }}</span>
            </div>

            <div class="detail-item">
              <span class="label">Method:</span>
              <span class="value">
                {{ donation.donation_method === "mail" ? "📮 Mail" : "📍 Drop Off" }}
              </span>
            </div>

            <div class="detail-item">
              <span class="label">Submitted:</span>
              <span class="value">{{ formatDate(donation.created_at) }}</span>
            </div>

            <div v-if="donation.updated_at !== donation.created_at" class="detail-item">
              <span class="label">Last Updated:</span>
              <span class="value">{{ formatDate(donation.updated_at) }}</span>
            </div>
          </div>

          <div class="donation-progress">
            <div class="progress-steps">
              <div class="step" :class="{ active: isStepActive('pending', donation.status) }">
                <div class="step-icon">📝</div>
                <span>Submitted</span>
              </div>

              <div class="step" :class="{ active: isStepActive('received', donation.status) }">
                <div class="step-icon">📦</div>
                <span>Received</span>
              </div>

              <div class="step" :class="{ active: isStepActive('given_away', donation.status) }">
                <div class="step-icon">🎁</div>
                <span>Given Away</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useDonationsStore } from "@/stores/donations";

const donationsStore = useDonationsStore();

onMounted(() => {
  donationsStore.fetchUserDonations();
});

const getStatusClass = (status: string) => {
  switch (status) {
    case "pending":
      return "status-pending";
    case "received":
      return "status-received";
    case "given_away":
      return "status-completed";
    default:
      return "status-pending";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "pending":
      return "Pending";
    case "received":
      return "Received";
    case "given_away":
      return "Given Away";
    default:
      return "Unknown";
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const isStepActive = (stepStatus: string, currentStatus: string) => {
  const statusOrder = ["pending", "received", "given_away"];
  const stepIndex = statusOrder.indexOf(stepStatus);
  const currentIndex = statusOrder.indexOf(currentStatus);
  return currentIndex >= stepIndex;
};
</script>

<style scoped>
.my-donations-page {
  min-height: calc(100vh - 80px);
  padding: 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.my-donations-container {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-header h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #6b7280;
  font-size: 1.125rem;
  margin-bottom: 1.5rem;
}

.btn {
  display: inline-block;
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

.btn-primary:hover {
  background-color: #1d4ed8;
}

.loading {
  text-align: center;
  padding: 4rem 2rem;
  color: #6b7280;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e5e7eb;
  border-top: 4px solid #2563eb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h2 {
  font-size: 1.5rem;
  color: #374151;
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: #6b7280;
  margin-bottom: 2rem;
}

.donations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 1.5rem;
}

.donation-card {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e2e8f0;
  transition: transform 0.2s, box-shadow 0.2s;
}

.donation-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.donation-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.phone-info h3 {
  font-size: 1.25rem;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.condition {
  font-size: 0.875rem;
  color: #6b7280;
  background: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
}

.status-badge {
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
}

.status-pending {
  background: #fef3c7;
  color: #92400e;
}

.status-received {
  background: #dbeafe;
  color: #1e40af;
}

.status-completed {
  background: #d1fae5;
  color: #047857;
}

.donation-details {
  margin-bottom: 1.5rem;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f3f4f6;
}

.detail-item:last-child {
  border-bottom: none;
}

.label {
  font-weight: 600;
  color: #374151;
}

.value {
  color: #6b7280;
}

.code {
  font-family: "Courier New", monospace;
  background: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-weight: 600;
}

.donation-progress {
  border-top: 1px solid #e5e7eb;
  padding-top: 1.5rem;
}

.progress-steps {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
}

.progress-steps::before {
  content: "";
  position: absolute;
  top: 20px;
  left: 30px;
  right: 30px;
  height: 2px;
  background: #e5e7eb;
  z-index: 1;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  z-index: 2;
  flex: 1;
}

.step-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  transition: all 0.2s;
}

.step.active .step-icon {
  background: #2563eb;
  color: white;
}

.step span {
  font-size: 0.75rem;
  font-weight: 600;
  color: #6b7280;
  text-align: center;
}

.step.active span {
  color: #2563eb;
}

@media (max-width: 768px) {
  .donations-grid {
    grid-template-columns: 1fr;
  }

  .donation-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  .progress-steps {
    flex-direction: column;
    gap: 1rem;
  }

  .progress-steps::before {
    display: none;
  }

  .step {
    flex-direction: row;
    justify-content: flex-start;
    text-align: left;
  }
}
</style>
