import { orderApiRequest } from "@/api-request/order";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: updateOrder,
  } = useMutation({
    mutationKey: ["updateOrder"],
    mutationFn: async ({ orderId, body }: { orderId: string; body: any }) => {
      const response = await orderApiRequest.updateOrder(orderId, body);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orderList"],
        exact: true,
      });
    },
  });
  return { data, loading, updateOrder };
};

export const useGetOrderList = () => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["orderList"],
    queryFn: async () => {
      const response = await orderApiRequest.getOrderList();
      return response.payload;
    },
  });
  return { data: data ?? [], loading };
};
