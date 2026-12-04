import { createFileRoute } from "@tanstack/react-router";
import { FindLeadsPage } from "@/components/leads/FindLeadsPage";

export const Route = createFileRoute("/find-leads")({
  head: () => ({ meta: [{ title: "Find Leads · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
  component: FindLeadsPage,
});
