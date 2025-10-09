<template>
  <tr :class="{ 'has-error': hasErrors }">
    <td>
      <input
        v-model="localTags"
        type="text"
        placeholder="Введите метки через ;"
        :class="{ error: errors.tags }"
        @blur="handleTagsChange"
        @keydown.enter="handleTagsChange"
        maxlength="50"
      />
    </td>

    <td>
      <select
        name="account-type"
        v-model="localRecordType"
        @change="handleRecordTypeChange"
      >
        <option :value="RecordType.LOCAL">Локальная</option>
        <option :value="RecordType.LDAP">LDAP</option>
      </select>
    </td>

    <td :colspan="isLocal ? 1 : 2">
      <input
        v-model="localLogin"
        type="text"
        placeholder="Обязательное поле"
        :class="{ error: errors.login }"
        @blur="inputChange"
        @keydown.enter="inputChange"
        maxlength="100"
      />
    </td>

    <td v-show="isLocal">
      <div v-if="isLocal" class="password-field">
        <input
          v-model="localPassword"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Обязательное поле"
          :class="{ error: errors.password }"
          @blur="inputChange"
          @keydown.enter="inputChange"
          maxlength="100"
        />
        <button
          type="button"
          class="toggle-password"
          @click="showPassword = !showPassword"
        >
          <IconPasswordHidden v-show="!showPassword" />
          <IconPasswordOpen v-show="showPassword" />
        </button>
      </div>
      <div v-else class="ldap-password"></div>
    </td>

    <td>
      <button
        @click="handleDelete"
        class="btn-delete"
        title="Удалить учетную запись"
      >
        <IconTrash />
      </button>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { ref, watch, computed, reactive } from "vue";
import { useAccountStore } from "@/stores/accountStore.ts";
import { type Account, type AccountError, RecordType } from "@/types/account";
import IconTrash from "@/components/icons/IconTrash.vue";
import IconPasswordOpen from "@/components/icons/IconPasswordOpen.vue";
import IconPasswordHidden from "@/components/icons/IconPasswordHidden.vue";
interface Props {
  account: Account;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  deleteAccount: [id: string];
}>();

const accountStore = useAccountStore();

const localTags = ref("");
const localRecordType = ref<RecordType>(RecordType.LOCAL);
const localLogin = ref("");
const localPassword = ref("");
const showPassword = ref(false);
const isLocal = computed(() => localRecordType.value === RecordType.LOCAL);
let errors = reactive<AccountError>({ tags: "", login: "", password: "" });
const hasErrors = computed(
  () => errors && !Object.values(errors).some((er) => er.length > 0)
);

watch(
  () => props.account,
  (account) => {
    localTags.value = accountStore.formatTags(account.tags);
    localRecordType.value = account.recordType;
    localLogin.value = account.login;
    localPassword.value = account.password || "";
  },
  { immediate: true }
);

const handleTagsChange = () => {
  const tags = accountStore.parseTags(localTags.value);
  accountStore.updateAccount(props.account.id, { tags });
};

const handleRecordTypeChange = () => {
  const updates: Partial<Account> = {
    recordType: localRecordType.value,
  };

  if (localRecordType.value === RecordType.LDAP) {
    updates.password = null;
    localPassword.value = "";
  } else {
    updates.password = localPassword.value;
  }
  validateAndSave(updates);
};

const inputChange = () => {
  const updates: Partial<Account> = {
    login: localLogin.value,
    recordType: localRecordType.value,
  };

  if (localRecordType.value === RecordType.LOCAL) {
    updates.password = localPassword.value;
  }

  updates.tags = accountStore.parseTags(localTags.value);
  validateAndSave(updates);
};

const validateAccount = (account: Account): boolean => {
  errors.tags = "";
  errors.login = "";
  errors.password = "";
  if (!account.login.trim()) {
    errors.login = "Логин обязателен для заполнения";
  }

  if (account.recordType === RecordType.LOCAL) {
    if (!account.password) {
      errors.password = "Пароль обязателен для локальных записей";
    }
  }
  const isValid = !Object.values(errors).some((er) => er.length > 0);
  return isValid;
};

const validateAndSave = (updates: Partial<Account>) => {
  const isValid = validateAccount({
    ...props.account,
    ...updates,
  });
  if (isValid) accountStore.updateAccount(props.account.id, updates);
};

const handleDelete = () => {
  //Заменить на модальное окно
  if (confirm("Вы уверены, что хотите удалить эту учетную запись?")) {
    emit("deleteAccount", props.account.id);
    accountStore.deleteAccount(props.account.id);
  }
};
</script>

<style scoped>
tr.has-error {
  background-color: #fff5f5;
}

input,
select {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.875rem;
}

input:focus,
select:focus {
  outline: none;
  border-color: #007bff;
}

input.error,
select.error {
  border-color: red;
  background-color: #fff5f5;
}

.password-field {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.5rem;
  height: 100%;
}
.toggle-password svg {
  width: 12px;
}
.ldap-password {
  text-align: center;
  color: #6c757d;
  font-size: 1.2rem;
}

.btn-delete {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.btn-delete svg {
  transition: all 0.2s;
}
.btn-delete:hover svg {
  fill: red;
}

td {
  vertical-align: top;
  padding: 0.75rem;
}
</style>
