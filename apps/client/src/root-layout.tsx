import { Outlet } from "@tanstack/react-router";

export function RootLayout() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-white px-6 py-10 text-zinc-900">
      <Outlet />
    </main>
  );
}
