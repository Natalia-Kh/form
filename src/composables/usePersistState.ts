import { useAccountStore } from "@/stores/accountStore.ts";
import { onMounted, onUnmounted } from "vue";

export const usePersistState = () => {
  const store = useAccountStore();
  const saveStore = () => {
    localStorage.setItem("account-store", JSON.stringify(store.$state));
  };
  onMounted(() => {
    const saved = localStorage.getItem("account-store");
    if (saved) {
      store.$patch(JSON.parse(saved));
    }
    window.addEventListener("beforeunload", saveStore);
  });
  onUnmounted(() => {
    window.removeEventListener("beforeunload", saveStore);
  });
};
