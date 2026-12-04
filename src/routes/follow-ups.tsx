import { createFileRoute } from "@tanstack/react-router";
import { FollowUpsPage } from "@/components/leads/FollowUpsPage";

export const Route = createFileRoute("/follow-ups")({
  head: () => ({ meta: [{ title: "Follow-ups · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
  component: FollowUpsPage,
});
