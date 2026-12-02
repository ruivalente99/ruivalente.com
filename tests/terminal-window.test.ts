import { describe, test, expect } from "bun:test";
import { buildFileSystem } from "../lib/terminal/build-fs";
import {
  getNode,
  resolvePath,
  displayPath,
  completePath,
  HOME,
} from "../lib/terminal/filesystem";
import { TERM_THEMES, getTheme, DEFAULT_THEME } from "../lib/terminal/themes";
import { COMMANDS, GAMES, execute } from "../components/terminal/run-command";
import type { TermAPI } from "../components/terminal/types";

function createMockTermAPI() {
  const root = buildFileSystem({});
  const output: string[] = [];
  let cwd = HOME;
  let user = "guest";
  let themeName = DEFAULT_THEME;

  const api: TermAPI = {
    fsRoot: root,
    getCwd: () => cwd,
    setCwd: (p) => {
      cwd = p;
    },
    print: () => {},
    println: (text = "") => {
      output.push(text);
    },
    printLines: (lines) => {
      output.push(...lines);
    },
    clear: () => {
      output.length = 0;
    },
    getUser: () => user,
    setUser: (u) => {
      user = u;
    },
    getThemeName: () => themeName,
    setThemeByName: (name) => {
      const found = TERM_THEMES.find((t) => t.name === name && !t.hidden);
      if (!found) return false;
      themeName = name;
      return true;
    },
    unlockTheme: () => {},
    isThemeUnlocked: () => false,
    openVim: () => {},
    startSnake: () => {},
    setInteractive: () => {},
    toggleEffect: () => {},
    resetEffects: () => {},
    navigate: () => {},
    openUrl: () => {},
    schedule: () => {},
    getHistory: () => [],
    bootTime: 0,
  };

  return { api, output, getCwd: () => cwd, getThemeName: () => themeName };
}

describe("Terminal Window & Filesystem Substance", () => {
  test("builds complete virtual filesystem with home directory and system nodes", () => {
    const root = buildFileSystem({});
    expect(root).toBeDefined();
    expect(root.type).toBe("dir");

    const homeNode = getNode(root, HOME);
    expect(homeNode).toBeDefined();
    expect(homeNode?.type).toBe("dir");

    const etcNode = getNode(root, "/etc");
    expect(etcNode).toBeDefined();

    const projectsNode = getNode(root, `${HOME}/projects`);
    expect(projectsNode).toBeDefined();

    const experienceNode = getNode(root, `${HOME}/experience`);
    expect(experienceNode).toBeDefined();
  });

  test("resolves relative paths, tilde home expansion, and tab completion", () => {
    const root = buildFileSystem({});
    expect(resolvePath(HOME, "projects")).toBe(`${HOME}/projects`);
    expect(resolvePath(`${HOME}/projects`, "..")).toBe(HOME);
    expect(resolvePath("/etc", "~")).toBe(HOME);
    expect(displayPath(HOME)).toBe("~");
    expect(displayPath(`${HOME}/projects`)).toBe("~/projects");

    const dirCompletions = completePath(root, HOME, "proj", true);
    expect(dirCompletions).toContain("projects/");
  });

  test("executes core shell commands (pwd, whoami, cd, theme)", () => {
    const { api, output, getCwd, getThemeName } = createMockTermAPI();

    execute("pwd", api);
    expect(output[output.length - 1]).toBe(HOME);

    execute("whoami", api);
    expect(output[output.length - 1]).toContain("guest");

    execute("cd projects", api);
    expect(getCwd()).toBe(`${HOME}/projects`);

    execute("cd ..", api);
    expect(getCwd()).toBe(HOME);

    execute("theme dracula", api);
    expect(getThemeName()).toBe("dracula");
  });

  test("contains valid terminal themes with default matrix and signature palettes", () => {
    expect(TERM_THEMES.length).toBeGreaterThanOrEqual(5);

    const defaultTheme = getTheme(DEFAULT_THEME);
    expect(defaultTheme).toBeDefined();
    expect(defaultTheme.name).toBe("matrix");
    expect(defaultTheme.colors.bg).toBeDefined();
    expect(defaultTheme.colors.fg).toBeDefined();
    expect(defaultTheme.colors.accent).toBeDefined();

    const draculaTheme = getTheme("dracula");
    expect(draculaTheme.colors.selection).toBeDefined();

    const cyberpunkTheme = getTheme("cyberpunk");
    expect(cyberpunkTheme.colors.cyan).toBeDefined();
  });

  test("contains essential unix commands and games", () => {
    const commandNames = COMMANDS.map((c) => c.name);
    expect(commandNames).toContain("ls");
    expect(commandNames).toContain("cd");
    expect(commandNames).toContain("cat");
    expect(commandNames).toContain("clear");
    expect(commandNames).toContain("theme");
    expect(commandNames).toContain("help");
    expect(commandNames).toContain("whoami");
    expect(commandNames).toContain("neofetch");
    expect(commandNames).toContain("vim");

    expect(GAMES).toContain("snake");
    expect(GAMES).toContain("guess");
    expect(GAMES).toContain("tictactoe");
  });

  test("all terminal commands and themes maintain strict lowercase and zero emojis", () => {
    const emojiRegex = /[\uD800-\uDBFF][\uDC00-\uDFFF]|\u2600-\u27BF/;

    for (const cmd of COMMANDS) {
      expect(cmd.name).toBe(cmd.name.toLowerCase());
      expect(cmd.desc).toBe(cmd.desc.toLowerCase());
      expect(emojiRegex.test(cmd.name)).toBe(false);
      expect(emojiRegex.test(cmd.desc)).toBe(false);
    }

    for (const th of TERM_THEMES) {
      expect(th.name).toBe(th.name.toLowerCase());
      expect(th.desc).toBe(th.desc.toLowerCase());
      expect(emojiRegex.test(th.name)).toBe(false);
      expect(emojiRegex.test(th.desc)).toBe(false);
    }

    for (const game of GAMES) {
      expect(game).toBe(game.toLowerCase());
      expect(emojiRegex.test(game)).toBe(false);
    }
  });
});
