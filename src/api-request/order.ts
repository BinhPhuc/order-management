import http from "@/lib/http";
import {
  GetOrdersResType,
  UpdateOrderBodyType,
  UpdateOrderResType,
} from "@/schema/order.schema";

export const orderApiRequest = {
  getOrderList: () => http.get<GetOrdersResType>("/orders"),

  updateOrder: (orderId: string, body: UpdateOrderBodyType) =>
    http.put<UpdateOrderResType>(`/orders/${orderId}`, body),
};
