import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const safeSlug = path.basename(slug);

    const candidates = [
      `${safeSlug}.md`,
      `${safeSlug}-2022.md`,
      `${safeSlug}-2021.md`,
    ];

    for (const filename of candidates) {
      const targetPath = path.join(process.cwd(), "content", "experience", filename);
      if (fs.existsSync(targetPath)) {
        const content = fs.readFileSync(targetPath, "utf8");
        const lastModified = fs.statSync(targetPath).mtime.toISOString();
        return NextResponse.json({
          content,
          filePath: `/content/experience/${filename}`,
          lastModified,
        });
      }
    }

    return NextResponse.json({ error: "Content not found" }, { status: 404 });
  } catch (error) {
    console.error("Error reading experience content:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
