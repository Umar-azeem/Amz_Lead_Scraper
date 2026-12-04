import { createFileRoute } from "@tanstack/react-router";
import { HotLeadsPage } from "@/components/leads/LeadListPages";

export const Route = createFileRoute("/hot-leads")({
  head: () => ({ meta: [{ title: "Hot Leads · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
  component: HotLeadsPage,
});
