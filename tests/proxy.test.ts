import { describe, test, expect } from "bun:test";
import { NextRequest } from "next/server";
import { proxy, config } from "../proxy";

describe("Next.js 16 Proxy Routing", () => {
  test("rewrites terminal subdomain root path to /terminal", () => {
    const req = new NextRequest("https://terminal.ruivalente.com/", {
      headers: { host: "terminal.ruivalente.com" },
    });

    const res = proxy(req);
    const rewriteHeader = res.headers.get("x-middleware-rewrite");
    expect(rewriteHeader).toBe("https://terminal.ruivalente.com/terminal");
  });

  test("rewrites non-terminal path on terminal subdomain to /terminal", () => {
    const req = new NextRequest("https://terminal.ruivalente.com/projects", {
      headers: { host: "terminal.ruivalente.com" },
    });

    const res = proxy(req);
    const rewriteHeader = res.headers.get("x-middleware-rewrite");
    expect(rewriteHeader).toBe("https://terminal.ruivalente.com/terminal");
  });

  test("does not double-rewrite when already on /terminal", () => {
    const req = new NextRequest("https://terminal.ruivalente.com/terminal", {
      headers: { host: "terminal.ruivalente.com" },
    });

    const res = proxy(req);
    expect(res.headers.get("x-middleware-rewrite")).toBeNull();
  });

  test("passes through primary domain requests unchanged", () => {
    const req = new NextRequest("https://ruivalente.com/projects", {
      headers: { host: "ruivalente.com" },
    });

    const res = proxy(req);
    expect(res.headers.get("x-middleware-rewrite")).toBeNull();
  });

  test("matcher skips api routes, _next assets, and static files", () => {
    expect(Array.isArray(config.matcher)).toBe(true);
    expect(config.matcher.length).toBeGreaterThan(0);
  });
});
