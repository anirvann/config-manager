import { render, screen } from "@testing-library/react";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";
import { router } from "./router";
import { queryClient } from "./query-client";

describe("app routing", () => {
  it("renders home page through tanstack router", async () => {
    queryClient.clear();

    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ city: "London", temperature: 20, condition: "Clear" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    );

    expect(await screen.findByText("React + Fastify BFF setup")).toBeInTheDocument();
  });
});
