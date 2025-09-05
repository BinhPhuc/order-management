import { guestApiRequest } from "@/api-request/guest";
import {
  GuestCreateOrdersBodyType,
  GuestLoginBodyType,
} from "@/schema/guest.schema";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useLogin = () => {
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

export const useGuestGetOrderList = () => {
  const {
    data,
    isPending: loading,
    refetch,
  } = useQuery({
    queryKey: ["guestOrderList"],
    queryFn: async () => {
      const response = await guestApiRequest.getOrderList();
      return response.payload.data;
    },
  });
  return { data: data ?? [], loading, refetch };
};

export const useGuestCreateOrder = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: createOrder,
  } = useMutation({
    mutationKey: ["guestCreateOrder"],
    mutationFn: async (body: GuestCreateOrdersBodyType) => {
      const response = await guestApiRequest.createOrder(body);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ["guestOrderList"],
        exact: true,
      });
    },
  });
  return { data, loading, createOrder };
};
