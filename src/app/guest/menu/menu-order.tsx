"use client";
import Quantity from "@/app/guest/menu/quantity";
import { Button } from "@/components/ui/button";
import { DishStatus } from "@/constants/type";
import { useGetDishList } from "@/hooks/dish-hook";
import { useGuestCreateOrder } from "@/hooks/guest-hook";
import { cn, formatCurrency } from "@/lib/utils";
import { GuestCreateOrdersBodyType } from "@/schema/guest.schema";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";

export default function MenuOrder() {
  const { data: dishes } = useGetDishList();
  const [orders, setOrders] = useState<GuestCreateOrdersBodyType>([]);
  const { loading, createOrder } = useGuestCreateOrder();
  const router = useRouter();

  const orderPrices = useMemo(() => {
    return orders.reduce((acc, order) => {
      const dish = dishes?.find((dish) => dish.id === order.dishId);
      if (dish) {
        return acc + dish.price * order.quantity;
      }
      return acc;
    }, 0);
  }, [orders, dishes]);

  const handleQuantityChange = (dishId: number, quantity: number) => {
    setOrders((prevOrder) => {
      if (quantity === 0) {
        return prevOrder.filter((order) => order.dishId !== dishId);
      }
      const existingOrderIndex = prevOrder.findIndex(
        (order) => order.dishId === dishId
      );
      if (existingOrderIndex !== -1) {
        const updatedOrder = {
          ...prevOrder[existingOrderIndex],
          quantity,
        };
        return [
          ...prevOrder.slice(0, existingOrderIndex),
          updatedOrder,
          ...prevOrder.slice(existingOrderIndex + 1),
        ];
      }
      return [...prevOrder, { dishId, quantity }];
    });
  };

  const handleOrder = async () => {
    if (loading) return;
    const result = await createOrder(orders);
    router.push(`/guest/orders`);
  };

  return (
    <div>
      {dishes
        .filter((dist) => dist.status !== DishStatus.Hidden)
        .map((dish) => (
          <div
            key={dish.id}
            className={cn("flex gap-4 mt-4", {
              "pointer-events-none": dish.status === DishStatus.Unavailable,
            })}
          >
            <div className="flex-shrink-0 relative">
              {dish.status === DishStatus.Unavailable && (
                <span className="absolute inset-0 flex items-center justify-center text-sm text-red-500">
                  Hết hàng
                </span>
              )}
              <Image
                src={dish.image}
                alt={dish.name}
                height={100}
                width={100}
                quality={100}
                className="object-cover w-[80px] h-[80px] rounded-md"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm">{dish.name}</h3>
              <p className="text-xs">{dish.description}</p>
              <p className="text-xs font-semibold">
                {formatCurrency(dish.price)}
              </p>
            </div>
            <div className="flex-shrink-0 ml-auto flex justify-center items-center">
              <Quantity
                handleQuantityChange={(value) =>
                  handleQuantityChange(dish.id, value)
                }
                value={
                  orders.find((order) => order.dishId === dish.id)?.quantity ||
                  0
                }
              />
            </div>
          </div>
        ))}
      <div className="sticky bottom-0 mt-4">
        <Button
          onClick={handleOrder}
          className="w-full justify-between"
          disabled={orders.length === 0 || loading}
        >
          <span>Giỏ hàng · {orders.length} món</span>
          <span>{formatCurrency(orderPrices)}</span>
        </Button>
      </div>
    </div>
  );
}
