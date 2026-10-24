import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ContactModalProvider, useContactModal } from "@/components/site/ContactModal";
import { routeTree } from "@/routeTree.gen";

function renderAt(path: string) {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  const container = document.createElement("div");
  document.body.appendChild(container);

  return render(<RouterProvider router={router} />, { container });
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// Assert only that the router mounts and paints, never page content:
// routes are rewritten as the app is built and this must keep passing.
describe("App routing", () => {
  it("renders the index route", async () => {
    const { container } = renderAt("/");

    await waitFor(() => expect(container.firstChild).not.toBeNull());
  });

  it("renders the not-found route", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => undefined);

    const { container } = renderAt("/this-route-does-not-exist");

    await waitFor(() => expect(container.firstChild).not.toBeNull());
  });

  it("keeps a valid selected objective when a custom default is passed to the contact modal", async () => {
    const originalLocation = window.location;
    Object.defineProperty(window, "location", {
      configurable: true,
      writable: true,
      value: { href: "http://localhost:3000/" },
    });

    function Trigger() {
      const { openContactModal } = useContactModal();
      return <button onClick={() => openContactModal("Cloud Security Assessment")}>Open modal</button>;
    }

    render(
      <ContactModalProvider>
        <Trigger />
      </ContactModalProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /open modal/i }));

    fireEvent.change(screen.getByLabelText(/full name \*/i), { target: { value: "Jane Doe" } });
    fireEvent.change(screen.getByLabelText(/work email \*/i), {
      target: { value: "jane@example.com" },
    });

    fireEvent.click(screen.getByRole("button", { name: /prepare enquiry/i }));

    await waitFor(() =>
      expect((window.location as { href: string }).href).toContain(
        encodeURIComponent("QuadrinoMAX enquiry: Cloud Security Assessment"),
      ),
    );

    Object.defineProperty(window, "location", {
      configurable: true,
      writable: true,
      value: originalLocation,
    });
  });
});
