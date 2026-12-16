import callApi from "@/lib/api";

export async function getDashboard(signal) {
  const response = await callApi({
    url: "dashboard/overview",
    toastr: false,
    cache: "no-store",
    signal,
  });
  return response.data;
}
