import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { type Account, type Tag, RecordType } from "@/types/account.ts";

export const useAccountStore = defineStore("accounts", () => {
  let accounts = ref<Account[]>([]);
  const getAccounts = computed(() => accounts.value);

  const updateAccount = (id: string, updates: Partial<Account>) => {
    const index = accounts.value.findIndex((acc) => acc.id === id);
    if (index == -1) {
      accounts.value.push({
        id: "",
        tags: [],
        recordType: RecordType.LOCAL,
        login: "",
        password: "",
        ...updates,
      });
    } else if (accounts.value[index]) {
      accounts.value[index] = { ...accounts.value[index], ...updates };
    }
  };

  const deleteAccount = (id: string) => {
    accounts.value = accounts.value.filter((acc) => acc.id !== id);
  };

  const parseTags = (tagsString: string): Tag[] => {
    if (!tagsString.trim()) return [];

    /*     return tagsString
      .split(";")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0)
      .map((tag) => ({ text: tag })); */

    const result: { text: string }[] = [];
    const tags = tagsString.split(";");
    for (const tag of tags) {
      const trimmed = tag.trim();
      if (trimmed) {
        result.push({ text: trimmed });
      }
    }

    return result;
  };

  const formatTags = (tags: Tag[]): string => {
    return tags.map((tag) => tag.text).join("; ");
  };

  const generateId = (): string => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  return {
    accounts,
    getAccounts,
    updateAccount,
    deleteAccount,
    parseTags,
    formatTags,
    generateId,
  };
});
