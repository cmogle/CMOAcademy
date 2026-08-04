import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AcademyPage from "./page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("AcademyPage", () => {
  it("renders showcase-first discovery with deeper playbooks underneath", () => {
    render(<AcademyPage />);

    expect(screen.getByRole("heading", { name: /start with a useful win, not a syllabus/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /five useful things to try with ai/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /what do you need help with today/i })).toBeInTheDocument();
    expect(screen.getByText(/prompt to try/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /choosing the right ai workflow/i })[0]).toHaveAttribute("href", "/academy/choose");
    expect(screen.getAllByRole("link", { name: /supervised execution playbook/i })[0]).toHaveAttribute("href", "/academy/execute");
  });
});
