import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SyllabusPage from "./page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("SyllabusPage", () => {
  it("renders the seven-playbook syllabus and scheduled tasks guidance", () => {
    render(<SyllabusPage />);

    expect(screen.getByRole("heading", { name: /seven playbooks for actually working well with ai/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Choosing the right AI workflow" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Briefing playbook" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Critique playbook" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Research playbook" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Debate / opposition playbook" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Supervised execution playbook" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Verification / trust playbook" })).toBeInTheDocument();
    expect(screen.getAllByText(/scheduled tasks/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/scheduled tasks are included/i)).toBeInTheDocument();
  });
});
