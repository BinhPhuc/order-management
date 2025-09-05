"use client";
import Quantity from "@/app/guest/menu/quantity";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetDishList } from "@/hooks/dish-hook";
import { formatCurrency } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function MenuOrder() {
  const { data: dishes } = useGetDishList();
  return (
    <div>
      {dishes.map((dish) => (
        <div key={dish.id} className="flex gap-4">
          <div className="flex-shrink-0">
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
            <Quantity />
          </div>
        </div>
      ))}
      <div className="sticky bottom-0">
        <Button className="w-full justify-between">
          <span>Giỏ hàng · 2 món</span>
          <span>100,000 đ</span>
        </Button>
      </div>
    </div>
  );
}
