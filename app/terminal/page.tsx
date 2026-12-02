import fs from "fs";
import path from "path";
import { projects, experiences, education } from "@/lib/data";
import { buildFileSystem } from "@/lib/terminal/build-fs";
import { Terminal } from "@/components/terminal/terminal";

function readContent(subdir: "projects" | "experience" | "education", contentPath: string): string {
  try {
    const filename = path.basename(contentPath);
    return fs.readFileSync(path.join(process.cwd(), "content", subdir, filename), "utf8");
  } catch {
    return "";
  }
}

export default function TerminalPage() {
  const contentMap: Record<string, string> = {};
  for (const item of projects) {
    if (item.contentPath) contentMap[item.contentPath] = readContent("projects", item.contentPath);
  }
  for (const item of experiences) {
    if (item.contentPath) contentMap[item.contentPath] = readContent("experience", item.contentPath);
  }
  for (const item of education) {
    if (item.contentPath) contentMap[item.contentPath] = readContent("education", item.contentPath);
  }

  const root = buildFileSystem(contentMap);

  return (
    <>
      <h1 className="sr-only">terminal view of the rui valente portfolio</h1>
      <Terminal initialFs={root} />
    </>
  );
}
