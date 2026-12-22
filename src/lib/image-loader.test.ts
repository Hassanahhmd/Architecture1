import { describe, expect, it } from "vitest";
import imageLoader from "./image-loader";

const src = "/images/projects/mivida-lounge.webp";

describe("image loader", () => {
  it("gives the smallest copy that covers the asked width", () => {
    expect(imageLoader({ src, width: 96 })).toBe("/images/projects/w256/mivida-lounge.webp");
    expect(imageLoader({ src, width: 640 })).toBe("/images/projects/w640/mivida-lounge.webp");
    expect(imageLoader({ src, width: 641 })).toBe("/images/projects/w1080/mivida-lounge.webp");
  });

  it("gives the original when no copy is wide enough", () => {
    expect(imageLoader({ src, width: 1600 })).toBe(src);
  });

  it("leaves other pictures and other sites alone", () => {
    expect(imageLoader({ src: "/images/tour-poster.webp", width: 256 })).toBe("/images/tour-poster.webp");
    expect(imageLoader({ src: "https://example.com/images/projects/a.webp", width: 256 })).toBe("https://example.com/images/projects/a.webp");
  });
});
