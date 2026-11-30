import type { ApiResponse, StatisticsMergeData } from "@weave/types";

export const siteVisit = async () => {
  return useRequest()<ApiResponse<void>>("/statistics/visit", { method: "POST" });
};

export const fetchStatisticsMerge = async () => {
  return useRequest()<ApiResponse<StatisticsMergeData>>("/statistics/merge", {
    method: "GET",
  });
};
