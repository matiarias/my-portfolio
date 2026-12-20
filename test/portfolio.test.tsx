import { test, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import About from "@/components/About";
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
  const { container } = render(<Experience />);
  expect(screen.getAllByRole("heading", { name: /Santander/ })).toHaveLength(1);
  expect(screen.getAllByText("Software Engineer")).toHaveLength(2);
  const highlights = Object.values(portfolioContent.es.experience.items).flatMap(
    (job) => job.highlights,
  );
  expect(highlights).toHaveLength(10);
  expect(container.querySelectorAll(".highlights li")).toHaveLength(highlights.length);
  expect(container.querySelectorAll("details")).toHaveLength(0);
});
test("about presents facts, highlights and agent workflow", () => {
  const { container } = render(<About />);
  const { about } = portfolioContent.es;
  const facts = container.querySelectorAll(".about-facts dt");
  expect(facts).toHaveLength(3);
  expect(facts[0]).toHaveTextContent(about.facts.baseLabel);
  for (const highlight of about.highlights) {
    expect(screen.getByRole("heading", { level: 3, name: highlight.title })).toBeVisible();
  }
  const tools = screen.getByRole("list", { name: about.agents.toolsLabel });
  expect(
    within(tools)
      .getAllByRole("listitem")
      .map((item) => item.textContent),
  ).toEqual(about.agents.tools);
  expect(within(tools).queryByText("Cursor")).toBeNull();
  const steps = container.querySelectorAll(".agents-steps li");
  expect(Array.from(steps).map((step) => step.textContent)).toEqual(
    about.agents.steps.map(
      (step, index) =>
        `${String(index + 1).padStart(2, "0")}${step}${index < about.agents.steps.length - 1 ? "→" : ""}`,
    ),
  );
  expect(screen.getByRole("link", { name: about.agents.link })).toHaveAttribute(
    "href",
    "#project-1",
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
