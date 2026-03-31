import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { HomePage } from "./home-page";

describe("HomePage", () => {
  it("renders page heading", async () => {
    const queryClient = new QueryClient();
    queryClient.clear();

    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ city: "London", temperature: 20, condition: "Clear" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(
      <QueryClientProvider client={queryClient}>
        <HomePage />
      </QueryClientProvider>,
    );

    expect(await screen.findByText("React + Fastify BFF setup")).toBeInTheDocument();
    expect(screen.getByText("Pick a city")).toBeInTheDocument();
  });
});
