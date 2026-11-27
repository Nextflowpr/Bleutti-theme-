import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/guides")({ component: GuideLayout });
function GuideLayout() {
  return <Outlet />;
}
