import { userApiRequest } from "@/api-request/user";
import {
  ChangePasswordBodyType,
  UpdateMeBodyType,
} from "@/schema/account.schema";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useFetchProfile = () => {
  const { data, isFetching: loading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const response = await userApiRequest.getProfile();
      return response.payload.data;
    },
  });
  return { data, loading };
};

export const useSetProfile = () => {
  const queryClient = useQueryClient();
  const { mutateAsync } = useMutation({
    mutationFn: async (data: UpdateMeBodyType) => {
      const response = await userApiRequest.updateProfile(data);
      return response.payload;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },
  });
  return { updateProfile: mutateAsync };
};

export const useChangePassword = () => {
  const { mutateAsync } = useMutation({
    mutationFn: async (data: ChangePasswordBodyType) => {
      const response = await userApiRequest.changePassword(data);
      return response.payload;
    },
  });
  return { changePassword: mutateAsync };
};
