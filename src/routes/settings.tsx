import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/components/dashboard/SettingsPage";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
  component: SettingsPage,
});
