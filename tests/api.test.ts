import { describe, test, expect } from "bun:test";
import { NextRequest } from "next/server";

import { GET as getProjects } from "../app/api/projects/route";
import { GET as getProjectBySlug } from "../app/api/projects/[slug]/route";
import { GET as getProjectContent } from "../app/api/projects/[slug]/content/route";
import { GET as getExperience } from "../app/api/experience/route";
import { GET as getEducation } from "../app/api/education/route";
import { GET as getStack } from "../app/api/stack/route";
import { GET as getThemes } from "../app/api/themes/route";
import { GET as getSearch } from "../app/api/search/route";
import { GET as getDarkSideProfile } from "../app/api/dark-side/profile/route";
import { POST as postContact, GET as getContact } from "../app/api/contact/route";

describe("API Route Handlers", () => {
  test("GET /api/projects returns featured projects list", async () => {
    const res = await getProjects();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  test("GET /api/projects/[slug] returns 200 for known slug and 404 for unknown slug", async () => {
    const okRes = await getProjectBySlug(
      new Request("http://localhost/api/projects/bibliotheca"),
      { params: Promise.resolve({ slug: "bibliotheca" }) }
    );
    expect(okRes.status).toBe(200);
    const project = await okRes.json();
    expect(project.id).toBe("bibliotheca");

    const notFoundRes = await getProjectBySlug(
      new Request("http://localhost/api/projects/non-existent-slug"),
      { params: Promise.resolve({ slug: "non-existent-slug" }) }
    );
    expect(notFoundRes.status).toBe(404);
  });

  test("GET /api/projects/[slug]/content returns markdown content for valid project", async () => {
    const req = new NextRequest("http://localhost/api/projects/bibliotheca/content");
    const res = await getProjectContent(req, {
      params: Promise.resolve({ slug: "bibliotheca" }),
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(typeof body.content).toBe("string");
    expect(body.content.length).toBeGreaterThan(50);
  });

  test("GET /api/experience, /api/education, /api/stack, /api/themes, /api/search return 200", async () => {
    const [expRes, eduRes, stackRes, themesRes, searchRes, dsProfileRes] =
      await Promise.all([
        getExperience(),
        getEducation(),
        getStack(),
        getThemes(),
        getSearch(),
        getDarkSideProfile(),
      ]);

    expect(expRes.status).toBe(200);
    expect(eduRes.status).toBe(200);
    expect(stackRes.status).toBe(200);
    expect(themesRes.status).toBe(200);
    expect(searchRes.status).toBe(200);
    expect(dsProfileRes.status).toBe(200);

    const themes = await themesRes.json();
    expect(Array.isArray(themes.themes)).toBe(true);

    const search = await searchRes.json();
    expect(Array.isArray(search.projects)).toBe(true);
    expect(Array.isArray(search.experiences)).toBe(true);
  });

  test("GET /api/contact returns 405 Method Not Allowed", async () => {
    const res = await getContact();
    expect(res.status).toBe(405);
  });

  test("POST /api/contact validates payload with Zod v4 and returns 400 with issues on invalid input", async () => {
    const req = new NextRequest("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": "127.0.0.10",
      },
      body: JSON.stringify({
        name: "A",
        email: "not-an-email",
        subject: "Hi",
        message: "Short",
      }),
    });

    const res = await postContact(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe("invalid form data");
    expect(Array.isArray(body.details)).toBe(true);
    expect(body.details.length).toBeGreaterThanOrEqual(4);
  });

  test("POST /api/contact accepts valid payload in development mode", async () => {
    const prevKey = process.env.RESEND_API_KEY;
    delete process.env.RESEND_API_KEY;
    try {
      const req = new NextRequest("http://localhost/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-forwarded-for": "127.0.0.11",
        },
        body: JSON.stringify({
          name: "Ada Lovelace",
          email: "ada@example.com",
          subject: "Engineering inquiry",
          message: "Hello, I would like to discuss a software engineering collaboration.",
        }),
      });

      const res = await postContact(req);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.message).toBe("message sent successfully!");
    } finally {
      if (prevKey !== undefined) {
        process.env.RESEND_API_KEY = prevKey;
      }
    }
  });
});
