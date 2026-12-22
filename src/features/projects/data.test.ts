import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { copyWidths } from "../../lib/image-loader";
import { getProject, projects } from "./data";

const onDisk = (src: string) => existsSync(path.join(process.cwd(), "public", src));
const local = (src: string) => src.startsWith("/images/");

describe("project pictures", () => {
  it("every picture has its smaller copies for phones (npm run images:sizes)", () => {
    const folder = path.join(process.cwd(), "public/images/projects");
    const originals = readdirSync(folder).filter((name) => name.endsWith(".webp"));
    const missing = copyWidths.flatMap((width) => originals.filter((name) => !existsSync(path.join(folder, `w${width}`, name))).map((name) => `w${width}/${name}`));
    expect(missing).toEqual([]);
  });

  it("every local picture exists", () => {
    const missing = projects.flatMap((project) => [
      ...[project.cover, ...project.gallery].filter(local).filter((src) => !onDisk(src)),
      ...(project.pairs ?? []).flatMap((pair) => [pair.before, pair.after]).filter((src) => !onDisk(src)),
    ]);
    expect(missing).toEqual([]);
  });

  it("the cover opens the gallery", () => {
    for (const project of projects.filter((item) => item.gallery.length)) {
      expect(project.gallery[0], project.slug).toBe(project.cover);
    }
  });

  it("built projects open on a render, with the site photos after it", () => {
    expect(getProject("retail-mivida")?.cover).toMatch(/mivida-lounge/);
    expect(getProject("neoclassical-apartment")?.cover).toMatch(/mountain-view-roof/);
  });

  it("every render comes before the first site photo", () => {
    const lastRender = (gallery: string[], render: RegExp) => gallery.findLastIndex((src) => render.test(src));
    const mivida = getProject("retail-mivida")?.gallery ?? [];
    expect(lastRender(mivida, /mivida-(lounge|main-space|entrance|partition)/)).toBeLessThan(mivida.findIndex((src) => src.includes("mivida-built")));
    const flat = getProject("neoclassical-apartment")?.gallery ?? [];
    expect(lastRender(flat, /mountain-view-roof/)).toBeLessThan(flat.findIndex((src) => src.includes("mountain-view-stair")));
    expect(flat.filter((src) => !src.includes("mountain-view-roof"))[0]).toMatch(/mountain-view-stair/); // the finished stair leads the photos
  });

  it("no project shows the same picture twice", () => {
    for (const project of projects) expect(new Set(project.gallery).size, project.slug).toBe(project.gallery.length);
  });

  it("the Mountain View flat has before and after pairs named in both languages", () => {
    const pairs = getProject("neoclassical-apartment")?.pairs ?? [];
    expect(pairs).toHaveLength(5);
    for (const pair of pairs) {
      expect(pair.before).not.toBe(pair.after);
      expect(pair.width / pair.height).toBeGreaterThan(0.4);
      expect(pair.place.ar && pair.place.en).toBeTruthy();
    }
  });
});
