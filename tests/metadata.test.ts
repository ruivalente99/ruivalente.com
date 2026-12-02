import { describe, test, expect } from "bun:test";
import {
  generatePageMetadata,
  generateStructuredData,
  createAIContextPrompts,
} from "../lib/metadata";

interface PersonStructuredData {
  "@context": string;
  "@type": string | string[];
  name: string;
  worksFor: { name: string; url: string };
  hasOccupation?: Array<{
    name: string;
    startDate: string;
    endDate?: string;
    occupationLocation: { name: string; url: string };
  }>;
  mainEntity?: {
    "@type": string;
    itemListElement: Array<{
      "@type": string;
      position: number;
      name: string;
      url?: string;
      codeRepository?: string;
    }>;
  };
}

describe("Metadata & SEO Structured Data", () => {
  test("generates base page metadata with essential keywords and company names", () => {
    const meta = generatePageMetadata({
      title: "Test Page",
      description: "Test description for unit testing",
    });

    expect(meta.title).toBe("Test Page");
    expect(meta.description).toBe("Test description for unit testing");
    expect(meta.keywords).toBeDefined();

    const keywords = meta.keywords as string[];
    expect(keywords).toContain("Rui Valente");
    expect(keywords).toContain("Frontend Developer");
    expect(keywords).toContain("Xelerate");
    expect(keywords).toContain("Techem");
    expect(keywords).toContain("Openvia");
    expect(keywords).toContain("Neoception");
  });

  test("generates structured data for default person", () => {
    const structuredData = generateStructuredData("home") as PersonStructuredData;
    expect(structuredData["@context"]).toBe("https://schema.org");
    expect(structuredData["@type"]).toBe("Person");
    expect(structuredData.name).toBe("Rui Valente");
    expect(structuredData.worksFor.name).toBe("Xelerate | Techem");
    expect(structuredData.worksFor.url).toBe("https://www.techem.com");
  });

  test("generates structured data for experience page with occupations", () => {
    const structuredData = generateStructuredData("experience") as PersonStructuredData;
    expect(structuredData.hasOccupation).toBeDefined();
    expect(structuredData.hasOccupation!.length).toBeGreaterThanOrEqual(3);

    const xelerateOcc = structuredData.hasOccupation!.find(
      (o) => o.occupationLocation.name === "Xelerate | Techem"
    );
    expect(xelerateOcc).toBeDefined();
    expect(xelerateOcc?.name).toBe("Frontend Engineer");
    expect(xelerateOcc?.startDate).toBe("2025");

    const openviaOcc = structuredData.hasOccupation!.find(
      (o) => o.occupationLocation.name === "Openvia"
    );
    expect(openviaOcc).toBeDefined();
    expect(openviaOcc?.endDate).toBe("2025");
  });

  test("generates structured data for projects page with SoftwareApplication list", () => {
    const structuredData = generateStructuredData("projects", {
      projects: [
        {
          title: "Bibliotheca",
          description: "Component library",
          demo: "https://bibliotheca.ruivalente.com",
          github: "https://github.com/ruivalente99/bibliotheca",
        },
      ],
    }) as PersonStructuredData;

    expect(structuredData.mainEntity?.["@type"]).toBe("ItemList");
    expect(structuredData.mainEntity?.itemListElement.length).toBe(1);
    expect(structuredData.mainEntity?.itemListElement[0].name).toBe("Bibliotheca");
    expect(structuredData.mainEntity?.itemListElement[0].position).toBe(1);
  });

  test("generates AI context prompts with Xelerate | Techem", () => {
    const prompts = createAIContextPrompts("page", "testing context");
    expect(prompts["ai-current-role"]).toContain("Xelerate | Techem");
    expect(prompts["ai-developer"]).toContain("Rui Valente");
  });
});
