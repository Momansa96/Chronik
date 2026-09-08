import { describe, expect, it } from "vitest";
import { origineSite } from "@/lib/site";

describe("origineSite", () => {
  it("retient l'origine declaree, sans barre finale", () => {
    expect(origineSite({ NEXT_PUBLIC_SITE_URL: "https://chronik.app/" })).toBe(
      "https://chronik.app",
    );
  });

  it("ignore une variable declaree mais vide", () => {
    expect(
      origineSite({ NEXT_PUBLIC_SITE_URL: "  ", VERCEL_URL: "chronik.vercel.app" }),
    ).toBe("https://chronik.vercel.app");
  });

  it("prefixe en https l'URL fournie par Vercel", () => {
    expect(origineSite({ VERCEL_PROJECT_PRODUCTION_URL: "chronik.vercel.app" })).toBe(
      "https://chronik.vercel.app",
    );
  });

  it("retombe sur localhost quand rien n'est declare", () => {
    expect(origineSite({})).toBe("http://localhost:3000");
  });
});
