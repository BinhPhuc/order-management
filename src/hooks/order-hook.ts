import { orderApiRequest } from "@/api-request/order";
import { GetOrdersQueryParamsType } from "@/schema/order.schema";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: updateOrder,
  } = useMutation({
    mutationKey: ["updateOrder"],
    mutationFn: async ({ orderId, body }: { orderId: number; body: any }) => {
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

export const useGetOrderList = (queryParams: GetOrdersQueryParamsType) => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["orderList", queryParams],
    queryFn: async () => {
      const response = await orderApiRequest.getOrderList(queryParams);
      return response.payload.data;
    },
  });
  return { data: data ?? [], loading };
};

export const useGetOrderDetail = (orderId: number) => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["orderDetail", orderId],
    queryFn: async () => {
      const response = await orderApiRequest.getOrderDetail(orderId);
      return response.payload.data;
    },
    enabled: !!orderId,
  });
  return { data: data ?? {}, loading };
};
