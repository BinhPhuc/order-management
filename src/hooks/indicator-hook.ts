import indicatorApiRequest from "@/api-request/indicator";
import { DashboardIndicatorQueryParamsType } from "@/schema/indicator.schema";
import { useQuery } from "@tanstack/react-query";

export const useDashboardIndicator = (
  queryParams: DashboardIndicatorQueryParamsType
) => {
  const { data, isPending: loading } = useQuery({
    queryKey: ["dashboard-indicators", queryParams],
    queryFn: async () => {
      const result = await indicatorApiRequest.getDashboardIndicators(
        queryParams
      );
      return result.payload.data;
    },
  });
  return { data, loading };
};
