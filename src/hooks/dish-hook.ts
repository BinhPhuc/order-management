import { dishApiRequest } from "@/api-request/dish";
import { CreateDishBodyType, UpdateDishBodyType } from "@/schema/dish.schema";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetDishList = () => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["dishList"],
    queryFn: async () => {
      const response = await dishApiRequest.getDishList();
      return response.payload.data;
    },
  });
  return { data: data ?? [], loading };
};

export const useAddDish = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: addDish,
  } = useMutation({
    mutationKey: ["addDish"],
    mutationFn: async (body: CreateDishBodyType) => {
      const response = await dishApiRequest.addDish(body);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dishList"] });
    },
  });
  return { data, loading, addDish };
};

export const useGetDishById = (id: number | undefined) => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["dish", id],
    queryFn: async () => {
      const response = await dishApiRequest.getDishById(id as number);
      return response.payload.data;
    },
    enabled: id !== undefined,
  });
  return { data, loading };
};

export const useUpdateDish = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: updateDish,
  } = useMutation({
    mutationKey: ["updateDish"],
    mutationFn: async ({
      id,
      body,
    }: {
      id: number;
      body: UpdateDishBodyType;
    }) => {
      const response = await dishApiRequest.updateDish(id, body);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dishList"] });
    },
  });
  return { data, loading, updateDish };
};

export const useDeleteDish = () => {
  const queryClient = useQueryClient();
  const {
    data,
    isPending: loading,
    mutateAsync: deleteDish,
  } = useMutation({
    mutationKey: ["deleteDish"],
    mutationFn: async (id: number) => {
      const response = await dishApiRequest.deleteDish(id);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dishList"] });
    },
  });
  return { data, loading, deleteDish };
};
