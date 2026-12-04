import { readFileSync } from "fs";
import path from "path";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("course list opens a course detail page", () => {
  render(<App />);

  const assignmentsLink = screen.getByRole("link", {
    name: /back to assignments/i,
  });
  expect(assignmentsLink.getAttribute("href")).toMatch(/\/13_2\/$/);

  userEvent.click(screen.getByRole("link", { name: /browse courses/i }));
  expect(
    screen.getByRole("heading", { name: /courses to explore/i })
  ).toBeInTheDocument();
  expect(document.querySelector(".page-heading h1 .script")).toHaveTextContent(
    "explore"
  );
  expect(document.querySelector(".course-listing-featured")).toHaveTextContent(
    "A good place to start"
  );

  userEvent.click(
    screen.getByRole("link", { name: /view web programming details/i })
  );
  expect(
    screen.getByRole("heading", { name: "Web Programming" })
  ).toBeInTheDocument();
  expect(screen.getByText("Dr. Toshpulatov")).toBeInTheDocument();
});

test("13_2 is a standalone HTML page with project links and four exercises", () => {
  const html = readFileSync(
    path.resolve(__dirname, "../public/13_2/index.html"),
    "utf8"
  );
  const page = new DOMParser().parseFromString(html, "text/html");

  expect(page.querySelector("h1").textContent).toBe("My 13_2 Assignments");
  expect(page.querySelectorAll(".project-links a")).toHaveLength(2);
  expect(page.querySelectorAll("details")).toHaveLength(4);

  const catalogLink = page.querySelector(
    '.project-links a[href="../#/courses"]'
  );
  expect(catalogLink.getAttribute("href")).toBe("../#/courses");
  expect(catalogLink.getAttribute("target")).toBe("_blank");
  expect(
    new URL(
      catalogLink.getAttribute("href"),
      "https://aadi-eee.github.io/course-catalog-13_2/13_2/"
    ).href
  ).toBe("https://aadi-eee.github.io/course-catalog-13_2/#/courses");

  const portfolioLink = page.querySelector(
    '.project-links a[href="https://aadi-eee.github.io/portfolio/"]'
  );
  expect(portfolioLink.getAttribute("href")).toBe(
    "https://aadi-eee.github.io/portfolio/"
  );
  expect(portfolioLink.getAttribute("target")).toBe("_blank");
});

test("unknown routes show a 404 with a link back home", () => {
  window.history.replaceState({}, "", "/#/unknown-page");
  render(<App />);

  expect(
    screen.getByRole("heading", { name: /we couldn't find that page/i })
  ).toBeInTheDocument();

  userEvent.click(screen.getByRole("link", { name: /back to home/i }));
  expect(
    screen.getByRole("heading", { name: /find your next course/i })
  ).toBeInTheDocument();
  window.history.replaceState({}, "", "/#/");
});
