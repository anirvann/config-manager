import "@testing-library/jest-dom/vitest";

// TanStack Router can trigger scroll restoration during tests.
Object.defineProperty(window, "scrollTo", {
  value: () => {},
  writable: true,
});
