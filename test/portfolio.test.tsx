import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import { portfolioContent } from "@/data/portfolioContent";
import { projects } from "@/data/projectsData";
vi.mock("next/router", () => ({ useRouter: () => ({ locale: "es" }) }));
test("every project has bilingual copy", () => {
  expect(projects).toHaveLength(7);
  expect(projects.filter((p) => p.featured).map((p) => p.id)).toEqual([7]);
  for (const project of projects)
    for (const content of Object.values(portfolioContent))
      expect(content.projects.items[project.id].description).toBeTruthy();
});
test("groups both Santander roles", () => {
  render(<Experience />);
  expect(screen.getAllByRole("heading", { name: /Santander/ })).toHaveLength(1);
  expect(screen.getAllByText("Software Engineer")).toHaveLength(2);
  expect(screen.getAllByRole("listitem")).toHaveLength(
    Object.values(portfolioContent.es.experience.items).flatMap((job) => job.highlights).length,
  );
});
test("copy confirmation", async () => {
  const user = userEvent.setup();
  render(<Contact />);
  await user.click(screen.getByText("Copiar email"));
  expect(await navigator.clipboard.readText()).toBe("maticarlosarias@gmail.com");
  expect(screen.getByRole("status")).toHaveTextContent("Email copiado");
});

test("email stays selectable when clipboard access fails", async () => {
  const user = userEvent.setup();
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
  try {
    render(<Contact />);
    await user.click(screen.getByRole("button", { name: "Copiar email" }));
    expect(screen.getByRole("status")).toHaveTextContent(portfolioContent.es.contact.failed);
    expect(screen.getByText("maticarlosarias@gmail.com")).toBeVisible();
  } finally {
    copy.mockRestore();
  }
});
test("uses the same title and project link in both languages", () => {
  for (const content of Object.values(portfolioContent)) {
    expect(content.role).toBe("Software Engineer");
    expect(content.metadata.title).toContain(content.role);
    expect(content.about.agents.example).toContain(content.projects.items[1].title);
  }
});
