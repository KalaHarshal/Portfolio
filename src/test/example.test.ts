import { describe, it, expect } from "vitest";
import { projects, github } from "../studio/projects";

describe("Portfolio links", () => {
  it("uses a separate repository for each project", () => {
    expect(new Set(projects.map((p) => p.repo)).size).toBe(projects.length);
    for (const project of projects) {
      expect(new URL(github + "/" + project.repo).pathname).toMatch(
        /^\/KalaHarshal\/[\w.-]+$/,
      );
    }
  });

  it("only offers HTTPS demos with a corresponding preview", () => {
    const previews = import.meta.glob("/public/work/*.webp");
    for (const { repo, demo } of projects) {
      if (!demo) continue;
      expect(new URL(demo).protocol).toBe("https:");
      expect(Object.keys(previews)).toContain(
        "/public/work/" + repo.toLowerCase() + ".webp",
      );
    }
  });
});

import { classify } from "../studio/neighbors";
it("classifies fictional profiles by their three nearest examples", () => {
  expect(classify(0, 0).winner).toBe(0);
  expect(classify(50, 50).winner).toBe(1);
  expect(classify(100, 100).winner).toBe(2);
  expect(classify(20, 68).nearest[0].distance).toBe(0);
});
