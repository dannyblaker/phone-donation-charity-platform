<template>
  <div class="admin-page">
    <div class="admin-container">
      <div class="page-header">
        <h1>Admin Dashboard</h1>
        <p>Manage all donations and track their status</p>
        <div class="header-stats">
          <div class="stat">
            <div class="stat-number">{{ stats.total }}</div>
            <div class="stat-label">Total Donations</div>
          </div>
          <div class="stat">
            <div class="stat-number">{{ stats.pending }}</div>
            <div class="stat-label">Pending</div>
          </div>
          <div class="stat">
            <div class="stat-number">{{ stats.received }}</div>
            <div class="stat-label">Received</div>
          </div>
          <div class="stat">
            <div class="stat-number">{{ stats.given_away }}</div>
            <div class="stat-label">Given Away</div>
          </div>
        </div>
      </div>

      <div class="filters">
        <div class="filter-group">
          <label for="statusFilter">Filter by Status:</label>
          <select id="statusFilter" v-model="statusFilter" class="filter-select">
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="received">Received</option>
            <option value="given_away">Given Away</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="methodFilter">Filter by Method:</label>
          <select id="methodFilter" v-model="methodFilter" class="filter-select">
            <option value="">All Methods</option>
            <option value="mail">Mail</option>
            <option value="drop_off">Drop Off</option>
          </select>
        </div>

        <button @click="clearFilters" class="btn btn-secondary">Clear Filters</button>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <p>Loading donations...</p>
      </div>

      <div v-else-if="filteredDonations.length === 0" class="empty-state">
        <div class="empty-icon">📋</div>
        <h2>No donations found</h2>
        <p>
          {{
            allDonations.length === 0
              ? "No donations have been submitted yet."
              : "No donations match the current filters."
          }}
        </p>
      </div>

      <div v-else class="donations-table">
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Device</th>
                <th>Code</th>
                <th>Donor</th>
                <th>Method</th>
                <th>Status</th>
                <th>Submitted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="donation in filteredDonations" :key="donation.id" class="donation-row">
                <td>
                  <div class="device-info">
                    <strong>{{ donation.brand }} {{ donation.model }}</strong>
                    <small>{{ donation.condition }} condition</small>
                  </div>
                </td>

                <td>
                  <span class="code">{{ donation.unique_code }}</span>
                </td>

                <td>
                  <span class="email">{{ donation.profiles?.email || "N/A" }}</span>
                </td>

                <td>
                  <span class="method">
                    {{ donation.donation_method === "mail" ? "📮 Mail" : "📍 Drop Off" }}
                  </span>
                </td>

                <td>
                  <span class="status-badge" :class="getStatusClass(donation.status)">
                    {{ getStatusText(donation.status) }}
                  </span>
                </td>

                <td>
                  <div class="date-info">
                    <div>{{ formatDate(donation.created_at) }}</div>
                    <small v-if="donation.updated_at !== donation.created_at">
                      Updated: {{ formatDate(donation.updated_at) }}
                    </small>
                  </div>
                </td>

                <td>
                  <div class="action-buttons">
                    <button
                      v-if="donation.status === 'pending'"
                      @click="updateStatus(donation.id, 'received')"
                      :disabled="updating"
                      class="btn btn-sm btn-primary"
                    >
                      Mark Received
                    </button>

                    <button
                      v-if="donation.status === 'received'"
                      @click="updateStatus(donation.id, 'given_away')"
                      :disabled="updating"
                      class="btn btn-sm btn-success"
                    >
                      Mark Given Away
                    </button>

                    <span v-if="donation.status === 'given_away'" class="completed-text">
                      ✅ Complete
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useDonationsStore } from "@/stores/donations";
import type { Database } from "@/lib/supabase";

type DonationWithProfile = Database["public"]["Tables"]["donations"]["Row"] & {
  profiles?: { email: string } | null;
};

const donationsStore = useDonationsStore();

const allDonations = ref<DonationWithProfile[]>([]);
const loading = ref(false);
const updating = ref(false);
const statusFilter = ref("");
const methodFilter = ref("");

const stats = computed(() => {
  const total = allDonations.value.length;
  const pending = allDonations.value.filter((d) => d.status === "pending").length;
  const received = allDonations.value.filter((d) => d.status === "received").length;
  const given_away = allDonations.value.filter((d) => d.status === "given_away").length;

  return { total, pending, received, given_away };
});

const filteredDonations = computed(() => {
  let filtered = allDonations.value;

  if (statusFilter.value) {
    filtered = filtered.filter((d) => d.status === statusFilter.value);
  }

  if (methodFilter.value) {
    filtered = filtered.filter((d) => d.donation_method === methodFilter.value);
  }

  return filtered.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
});

onMounted(async () => {
  await loadDonations();
});

const loadDonations = async () => {
  loading.value = true;
  const { data } = await donationsStore.fetchAllDonations();
  if (data) {
    allDonations.value = data;
  }
  loading.value = false;
};

const updateStatus = async (id: string, status: "received" | "given_away") => {
  updating.value = true;

  const { data, error } = await donationsStore.updateDonationStatus(id, status);

  if (error) {
    alert("Failed to update status: " + (error as any).message);
  } else if (data) {
    // Update the local data
    const donationIndex = allDonations.value.findIndex((d) => d.id === id);
    if (donationIndex !== -1) {
      allDonations.value[donationIndex] = { ...allDonations.value[donationIndex], ...data };
    }
  }

  updating.value = false;
};

const clearFilters = () => {
  statusFilter.value = "";
  methodFilter.value = "";
};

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
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
</script>

<style scoped>
.admin-page {
  min-height: calc(100vh - 80px);
  padding: 2rem;
  background: #f8fafc;
}

.admin-container {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 2rem;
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
  margin-bottom: 2rem;
}

.header-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.stat {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #2563eb;
  margin-bottom: 0.25rem;
}

.stat-label {
  color: #6b7280;
  font-size: 0.875rem;
}

.filters {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: end;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-group label {
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
}

.filter-select {
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  min-width: 150px;
}

.filter-select:focus {
  outline: none;
  border-color: #2563eb;
}

.btn {
  padding: 0.5rem 1rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: 0.375rem;
  transition: all 0.2s;
  border: none;
  cursor: pointer;
  font-size: 0.875rem;
}

.btn-sm {
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
}

.btn-primary {
  background-color: #2563eb;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.btn-secondary {
  background-color: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background-color: #4b5563;
}

.btn-success {
  background-color: #059669;
  color: white;
}

.btn-success:hover:not(:disabled) {
  background-color: #047857;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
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
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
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
}

.donations-table {
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  background: #f9fafb;
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
  white-space: nowrap;
}

td {
  padding: 1rem;
  border-bottom: 1px solid #f3f4f6;
  vertical-align: top;
}

.donation-row:hover {
  background: #f9fafb;
}

.device-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.device-info small {
  color: #6b7280;
  font-size: 0.75rem;
}

.code {
  font-family: "Courier New", monospace;
  background: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.email {
  font-size: 0.875rem;
  color: #374151;
}

.method {
  font-size: 0.875rem;
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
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

.date-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.875rem;
}

.date-info small {
  color: #6b7280;
  font-size: 0.75rem;
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.completed-text {
  color: #059669;
  font-size: 0.75rem;
  font-weight: 600;
}

@media (max-width: 768px) {
  .filters {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-group {
    width: 100%;
  }

  .filter-select {
    min-width: auto;
  }

  .header-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  th,
  td {
    padding: 0.75rem 0.5rem;
    font-size: 0.875rem;
  }

  .action-buttons {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
