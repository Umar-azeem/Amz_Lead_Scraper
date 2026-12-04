import { createFileRoute } from "@tanstack/react-router";
import { SavedLeadsPage } from "@/components/leads/LeadListPages";

export const Route = createFileRoute("/saved-leads")({
  head: () => ({ meta: [{ title: "Saved Leads · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
  component: SavedLeadsPage,
});
