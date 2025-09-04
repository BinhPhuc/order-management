import http from "@/lib/http";
import {
  CreateDishBodyType,
  DishListResType,
  DishResType,
  UpdateDishBodyType,
} from "@/schema/dish.schema";

export const dishApiRequest = {
  getDishList: () =>
    http.get<DishListResType>("/dishes", { next: { tags: ["dishes"] } }),

  addDish: (data: CreateDishBodyType) =>
    http.post<DishResType>("/dishes", data),

  getDishById: (id: number) => http.get<DishResType>(`/dishes/${id}`),

  updateDish: (id: number, data: UpdateDishBodyType) =>
    http.put<DishResType>(`/dishes/${id}`, data),

  deleteDish: (id: number) => http.delete<DishResType>(`/dishes/${id}`),
};
