import { guestApiRequest } from "@/api-request/guest";
import { GuestLoginBodyType } from "@/schema/guest.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: login,
  } = useMutation({
    mutationKey: ["login"],
    mutationFn: async (body: GuestLoginBodyType) => {
      const response = await guestApiRequest.login(body);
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
  return { data, loading, login };
};

export const useLogout = () => {
  const {
    data,
    isPending: loading,
    mutateAsync: logout,
  } = useMutation({
    mutationKey: ["logout"],
    mutationFn: async () => {
      const response = await guestApiRequest.logout();
      return response;
    },
  });
  return { data, loading, logout };
};
