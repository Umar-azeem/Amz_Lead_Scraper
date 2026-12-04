import { createFileRoute } from "@tanstack/react-router";
import { AllLeadsPage } from "@/components/leads/LeadListPages";

export const Route = createFileRoute("/all-leads")({
  head: () => ({ meta: [{ title: "All Leads · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
  component: AllLeadsPage,
});
