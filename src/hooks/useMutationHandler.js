import { useMutation } from "@tanstack/react-query";
import { onErrorShowMessage } from "../utils/ErrorMessage";

export const useMutationHandler = (mutationFn, options = {}) => {
  return useMutation({
    mutationFn,
    onMutate: options?.onMutate,
    onSuccess: (data, variables, context) => {
      // Execute custom onSuccess if passed in options
      options?.onSuccess?.(data, variables);

      // Log if successMessage is provided
      // if (options.successMessage) {
      // console.log("Success::", data, options.apiTitle, "::", options.successMessage);
      // }
    },
    onError: (error) => {
      console.log({ error });
      options?.onError?.(error);
      onErrorShowMessage(error);
    },
  });
};
