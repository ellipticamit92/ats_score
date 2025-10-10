import { showToast } from "@/lib/toast";
import { useCallback } from "react";

export function useToast() {
  const handleAsyncWithPromise = useCallback(
    async <T>(
      operation: () => Promise<T>,
      entity: string,
      successMessage?: (data: T) => string
    ) => {
      return showToast.promise(operation(), {
        loading: `Processing ${entity}...`,
        success: successMessage || (() => `${entity} processed successfully`),
        error: (err: unknown) => {
          const errorMessage = err instanceof Error ? err.message : 'Unknown error';
          return `Failed to process ${entity}: ${errorMessage}`;
        },
      });
    },
    []
  );

  const handleAsyncOperation = useCallback(
    async (
      operation: () => Promise<unknown>,
      entity: string,
      action: "create" | "update" | "delete" | "fetch"
    ) => {
      const loadingToast = showToast[`${action}Loading`](entity);

      try {
        const result = await operation();
        showToast.dismiss(loadingToast);
        showToast[`${action}Success`](entity);
        return result;
      } catch (error: unknown) {
        showToast.dismiss(loadingToast);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        showToast[`${action}Error`](entity, errorMessage);
        throw error;
      }
    },
    []
  );

  return {
    handleAsyncOperation,
    handleAsyncWithPromise,
    ...showToast,
  };
}
