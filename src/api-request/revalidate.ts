import http from "@/lib/http";

export const revalidateApiRequest = {
  revalidate: (tag: string) =>
    http.get(`/api/revalidate?tag=${tag}`, {
      baseUrl: "",
    }),
};
