import { authApiRequest } from "@/api-request/auth";
import { LoginBodyType } from "@/schema/auth.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const { data, isPending, mutateAsync } = useMutation({
    mutationKey: ["login"],
    mutationFn: async (body: LoginBodyType) => {
      const response = await authApiRequest.login(body);
      if (response.status === 422) {
        throw new Error("Please check your email and password");
      }
      return response;
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ["profile"],
        exact: true,
      });
    },
  });
  return { data, isPending, login: mutateAsync };
};

export const useLogout = () => {
  const { data, isPending, mutateAsync } = useMutation({
    mutationKey: ["logout"],
    mutationFn: async () => {
      const response = await authApiRequest.logout();
      return response;
    },
  });
  return { data, isPending, logout: mutateAsync };
};
