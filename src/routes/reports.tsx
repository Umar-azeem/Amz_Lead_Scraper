import { createFileRoute } from "@tanstack/react-router";
import { ReportsPage } from "@/components/dashboard/ReportsPage";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
  component: ReportsPage,
});
