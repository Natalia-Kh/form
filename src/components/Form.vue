<template>
  <div class="form">
    <div class="form_header">
      <h1>Учетные записи</h1>
      <button
        @click="addAccount"
        class="btn-add"
        title="Добавить учетную запись"
      >
        <IconPlus />
      </button>
    </div>
    <div class="form_info">
      <IconQuestion />
      <span
        >Для указания нескольких меток для одной пары логин/пароль используйте
        разделитель ;</span
      >
    </div>
    <div class="form_container">
      <table class="form_table">
        <thead>
          <tr>
            <th scope="col">Метки</th>
            <th scope="col">Тип записи</th>
            <th scope="col">Логин</th>
            <th scope="col">Пароль</th>
            <th scope="col"></th>
          </tr>
        </thead>

        <tbody>
          <AccountRow
            v-for="account in accountsEditor"
            :key="account.id"
            :account="account"
            @deleteAccount="deleteAccount"
          />
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useAccountStore } from "@/stores/accountStore.ts";
import { type Account, RecordType } from "@/types/account.ts";
import AccountRow from "@/components/AccountRow.vue";
import IconPlus from "@/components/icons/IconPlus.vue";
import IconQuestion from "@/components/icons/IconQuestion.vue";
import { usePersistState } from "@/composables/usePersistState";
usePersistState();
let accountsEditor = ref<Account[]>([]);

const accountStore = useAccountStore();
onMounted(() => {
  accountsEditor.value = JSON.parse(JSON.stringify(accountStore.accounts));
});

const addAccount = () => {
  const newAccount: Account = {
    id: accountStore.generateId(),
    tags: [],
    recordType: RecordType.LOCAL,
    login: "",
    password: "",
  };
  accountsEditor.value.push(newAccount);
};
const deleteAccount = (id: string) => {
  accountsEditor.value = accountsEditor.value.filter((acc) => acc.id !== id);
};
</script>

<style scoped>
.form {
  padding: 2rem;
  max-width: 1200px;
  width: 100%;
}
.form_header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.form_header h1 {
  font-size: 18px;
}
.form_info {
  background-color: #b8d6f3;
  padding: 0.5rem;
  display: grid;
  grid-template-columns: 16px 1fr;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  border-radius: 4px;
  color: #555;
}
.form_info svg {
  width: 16px;
}
.btn-add {
  background: transparent;
  border: 1px solid black;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;
}

.btn-add svg {
  width: 12px;
}

.btn-add:hover {
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.form_container {
  width: 100%;
  overflow-y: auto;
}
.form_table {
  width: 100%;
  min-width: 800px;
  border-collapse: collapse;
  background: #f8f9fa;
  border-radius: 4px;
}

.form_table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;

  border-bottom: 1px solid #dee2e6;
}

.form_table tbody tr {
  border-bottom: 1px solid #e9ecef;
}

.form_table tbody tr:last-child {
  border-bottom: none;
}

.form_table tbody tr:hover {
  background: #ebf5ff;
}

.empty-state {
  padding: 3rem;
  text-align: center;
  color: #6c757d;
}

.empty-state p {
  margin: 0;
  font-size: 1.1rem;
}
</style>
