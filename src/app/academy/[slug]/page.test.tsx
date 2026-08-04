import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AcademyPlaybookPage from "./page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("AcademyPlaybookPage", () => {
  it("renders a real playbook page with workflow and related links", async () => {
    const Page = await AcademyPlaybookPage({ params: Promise.resolve({ slug: "execute" }) });
    render(Page);

    expect(screen.getByRole("heading", { name: "Supervised execution playbook" })).toBeInTheDocument();
    expect(screen.getAllByText(/scheduled task/i).length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: /how to run this playbook/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /starter prompt/i })).toBeInTheDocument();
    expect(screen.getByText(/help me design a supervised ai execution runbook/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /choosing the right ai workflow/i })).toHaveAttribute("href", "/academy/choose");
  });
});
