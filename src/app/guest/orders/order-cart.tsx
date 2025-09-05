"use client";
import { Badge } from "@/components/ui/badge";
import { useGuestGetOrderList } from "@/hooks/guest-hook";
import { formatCurrency, getVietnameseOrderStatus } from "@/lib/utils";
import { UpdateOrderResType } from "@/schema/order.schema";
import { socket } from "@/socket";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

export default function OrderCart() {
  const { data: orders, refetch } = useGuestGetOrderList();
  const [isConnected, setIsConnected] = useState(false);
  const [transport, setTransport] = useState("N/A");

  const orderPrices = useMemo(() => {
    return orders.reduce((acc, order) => {
      return acc + order.dishSnapshot.price * order.quantity;
    }, 0);
  }, [orders]);

  useEffect(() => {
    if (socket.connected) {
      onConnect();
    }

    function onConnect() {}

    function onDisconnect() {}

    function onUpdateOrder(data: UpdateOrderResType["data"]) {
      refetch();
      toast.info(`Đơn hàng #${data.id} đã được cập nhật!`);
    }

    socket.on("update-order", onUpdateOrder);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  return (
    <>
      {orders.map((order, index) => (
        <div key={order.id} className="flex gap-4 mt-4">
          <div className="text-sm font-semibold">{index + 1}</div>
          <div className="flex-shrink-0 relative">
            <Image
              src={order.dishSnapshot.image}
              alt={order.dishSnapshot.name}
              height={100}
              width={100}
              quality={100}
              className="object-cover w-[80px] h-[80px] rounded-md"
            />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm">{order.dishSnapshot.name}</h3>
            <p className="text-xs">{order.dishSnapshot.description}</p>
            <p className="text-xs font-semibold">
              {formatCurrency(order.dishSnapshot.price)} x{" "}
              <Badge className="px-1">{order.quantity}</Badge>
            </p>
          </div>
          <div className="flex-shrink-0 ml-auto flex justify-center items-center">
            <Badge variant={"outline"}>
              {getVietnameseOrderStatus(order.status)}
            </Badge>
          </div>
        </div>
      ))}
      <div className="sticky bottom-0 mt-4">
        <div className="w-full flex space-x-4 justify-end font-semibold text-xl">
          <span>Giá tiền · {orders.length} món: </span>
          <span>{formatCurrency(orderPrices)}</span>
        </div>
      </div>
    </>
  );
}
