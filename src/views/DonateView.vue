<template>
  <div class="donate-page">
    <div class="donate-container">
      <div class="donate-header">
        <h1>Donate Your Phone</h1>
        <p>
          Fill out the details if (donationError) { error.value = (donationError as any).message }
          else if (data) {low to donate your old phone
        </p>
      </div>

      <div class="donate-card">
        <form @submit.prevent="handleDonate" class="donate-form">
          <div class="form-row">
            <div class="form-group">
              <label for="brand">Phone Brand *</label>
              <select id="brand" v-model="formData.brand" required class="form-input">
                <option value="">Select Brand</option>
                <option value="Apple">Apple</option>
                <option value="Samsung">Samsung</option>
                <option value="Google">Google</option>
                <option value="OnePlus">OnePlus</option>
                <option value="Xiaomi">Xiaomi</option>
                <option value="Huawei">Huawei</option>
                <option value="LG">LG</option>
                <option value="Motorola">Motorola</option>
                <option value="Sony">Sony</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div class="form-group">
              <label for="model">Phone Model *</label>
              <input
                id="model"
                v-model="formData.model"
                type="text"
                required
                class="form-input"
                placeholder="e.g., iPhone 12, Galaxy S21"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="condition">Condition *</label>
            <select id="condition" v-model="formData.condition" required class="form-input">
              <option value="">Select Condition</option>
              <option value="Excellent">Excellent - Like new, no visible wear</option>
              <option value="Good">Good - Minor wear, fully functional</option>
              <option value="Fair">Fair - Noticeable wear, may have minor issues</option>
              <option value="Poor">Poor - Significant wear or damage, but still functional</option>
            </select>
          </div>

          <div class="form-group">
            <label>Donation Method *</label>
            <div class="radio-group">
              <label class="radio-option">
                <input v-model="formData.donation_method" type="radio" value="mail" required />
                <span class="radio-label">
                  <strong>📮 Mail</strong>
                  <small>We'll provide a prepaid shipping label</small>
                </span>
              </label>

              <label class="radio-option">
                <input v-model="formData.donation_method" type="radio" value="drop_off" required />
                <span class="radio-label">
                  <strong>📍 Drop Off</strong>
                  <small>Bring to our donation center</small>
                </span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            :disabled="donationsStore.loading || !isFormValid"
            class="btn btn-primary btn-large"
          >
            {{ donationsStore.loading ? "Generating Code..." : "Generate Donation Code" }}
          </button>

          <div v-if="error" class="error-message">
            {{ error }}
          </div>
        </form>
      </div>

      <!-- Success Modal -->
      <div v-if="showSuccessModal" class="modal-overlay" @click="closeModal">
        <div class="modal" @click.stop>
          <div class="modal-header">
            <h2>🎉 Donation Code Generated!</h2>
            <button @click="closeModal" class="close-btn">&times;</button>
          </div>

          <div class="modal-body">
            <div class="code-display">
              <h3>Your Donation Code:</h3>
              <div class="code">{{ generatedCode }}</div>
              <p class="code-instructions">
                Please <strong>print this code</strong> or
                <strong>write it on a sticky note</strong>
                and attach it to your device before sending/dropping off.
              </p>
            </div>

            <div class="next-steps">
              <h4>Next Steps:</h4>
              <ul v-if="formData.donation_method === 'mail'">
                <li>Attach the code to your device</li>
                <li>Package your phone securely</li>
                <li>Wait for our prepaid shipping label (email coming soon)</li>
                <li>Drop off at any post office</li>
              </ul>
              <ul v-else>
                <li>Attach the code to your device</li>
                <li>
                  Visit our donation center at: <br /><strong
                    >123 Charity Lane, City, ST 12345</strong
                  >
                </li>
                <li>Hours: Mon-Fri 9AM-5PM, Sat 10AM-3PM</li>
              </ul>
            </div>
          </div>

          <div class="modal-footer">
            <button @click="closeModal" class="btn btn-primary">Got It!</button>
            <RouterLink to="/my-donations" class="btn btn-secondary">
              View My Donations
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useDonationsStore } from "@/stores/donations";

const donationsStore = useDonationsStore();

const formData = ref({
  brand: "",
  model: "",
  condition: "",
  donation_method: "" as "mail" | "drop_off" | "",
});

const error = ref("");
const showSuccessModal = ref(false);
const generatedCode = ref("");

const isFormValid = computed(() => {
  return (
    formData.value.brand &&
    formData.value.model &&
    formData.value.condition &&
    formData.value.donation_method
  );
});

const handleDonate = async () => {
  error.value = "";

  const { data, error: donationError } = await donationsStore.createDonation({
    brand: formData.value.brand,
    model: formData.value.model,
    condition: formData.value.condition,
    donation_method: formData.value.donation_method as "mail" | "drop_off",
  });

  if (donationError) {
    error.value = (donationError as any).message || "Donation failed";
  } else if (data) {
    generatedCode.value = data.unique_code;
    showSuccessModal.value = true;

    // Reset form
    formData.value = {
      brand: "",
      model: "",
      condition: "",
      donation_method: "",
    };
  }
};

const closeModal = () => {
  showSuccessModal.value = false;
  generatedCode.value = "";
};
</script>

<style scoped>
.donate-page {
  min-height: calc(100vh - 80px);
  padding: 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.donate-container {
  max-width: 600px;
  margin: 0 auto;
}

.donate-header {
  text-align: center;
  margin-bottom: 2rem;
}

.donate-header h1 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.donate-header p {
  color: #6b7280;
  font-size: 1.125rem;
}

.donate-card {
  background: white;
  padding: 2.5rem;
  border-radius: 1rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
}

.donate-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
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

.radio-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.radio-option {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
}

.radio-option:hover {
  border-color: #2563eb;
  background-color: #f8fafc;
}

.radio-option input[type="radio"] {
  margin-top: 0.25rem;
}

.radio-option input[type="radio"]:checked {
  accent-color: #2563eb;
}

.radio-option:has(input:checked) {
  border-color: #2563eb;
  background-color: #eff6ff;
}

.radio-label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.radio-label small {
  color: #6b7280;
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
  text-align: center;
  display: inline-block;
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

.btn-secondary {
  background-color: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background-color: #4b5563;
}

.btn-large {
  padding: 1rem 2rem;
  font-size: 1.125rem;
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

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal {
  background: white;
  border-radius: 1rem;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-50px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.modal-header {
  padding: 1.5rem 1.5rem 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.modal-header h2 {
  color: #1f2937;
  margin: 0;
  flex: 1;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #374151;
}

.modal-body {
  padding: 1.5rem;
}

.code-display {
  text-align: center;
  margin-bottom: 2rem;
}

.code-display h3 {
  margin-bottom: 1rem;
  color: #374151;
}

.code {
  font-family: "Courier New", monospace;
  font-size: 1.5rem;
  font-weight: bold;
  background: #eff6ff;
  color: #1d4ed8;
  padding: 1rem;
  border-radius: 0.5rem;
  border: 2px dashed #2563eb;
  margin-bottom: 1rem;
  letter-spacing: 2px;
}

.code-instructions {
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.5;
}

.next-steps h4 {
  color: #374151;
  margin-bottom: 0.75rem;
}

.next-steps ul {
  color: #6b7280;
  padding-left: 1.25rem;
}

.next-steps li {
  margin-bottom: 0.5rem;
  line-height: 1.5;
}

.modal-footer {
  padding: 0 1.5rem 1.5rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .donate-card {
    padding: 1.5rem;
  }

  .modal-footer {
    flex-direction: column;
  }
}
</style>
