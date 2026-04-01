import { ref } from "vue";

export function useClipboard() {
  const copied = ref(false);
  const timeout = ref<ReturnType<typeof setTimeout> | null>(null);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      copied.value = true;

      // Reseta o estado após 2 segundos para feedback visual
      if (timeout.value) clearTimeout(timeout.value);
      timeout.value = setTimeout(() => {
        copied.value = false;
      }, 2000);
    } catch {
      // Fallback para browsers sem suporte à Clipboard API
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      copied.value = true;
    }
  }

  return { copy, copied };
}
