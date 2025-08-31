import { userApiRequest } from "@/api-request/user";
import { useQuery } from "@tanstack/react-query";

export const useProfile = () => {
  const { data, isFetching: loading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const response = await userApiRequest.getProfile();
      return response.payload.data;
    },
  });
  return { data, loading };
};
