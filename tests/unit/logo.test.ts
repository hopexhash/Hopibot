import { describe, expect, it } from "vitest";
import { logoSchema, siteSpecSchema } from "@/lib/site-spec";
import { renderSite } from "@/sites/render";
import { sampleSpec } from "../../scripts/render-family";

const olive = { subject: "olive", shapes: [{ t: "ellipse", cx: 21, cy: 29, rx: 9, ry: 12, rotate: -25, tone: "main", paint: "fill" }] };

describe("logo emblem", () => {
  it("only accepts shapes and path data, never markup", () => {
    expect(logoSchema.safeParse(olive).success).toBe(true);
    expect(logoSchema.safeParse({ subject: "x", shapes: [{ t: "path", d: 'M0 0"/><script>alert(1)</script>', tone: "main", paint: "fill" }] }).success).toBe(false);
    expect(logoSchema.safeParse({ subject: "x", shapes: [{ t: "image", href: "https://evil" }] }).success).toBe(false);
  });

  it("is drawn in the header instead of the initial, and absent without a logo", () => {
    const spec = sampleSpec("ambacht", "plain");
    spec.business.name = "Restaurant Olijfje";
    const plain = renderSite(spec, { assetBase: "/site-assets/", agencyName: "HOPI" } as never)[0].content;
    expect(plain).not.toContain(`class="fam-emblem`);
    const withLogo = siteSpecSchema.parse({ ...spec, business: { ...spec.business, logo: olive } });
    const html = renderSite(withLogo, { assetBase: "/site-assets/", agencyName: "HOPI" } as never)[0].content;
    expect(html).toContain('class="fam-emblem in-box"');
    expect(html).toContain("<ellipse");
  });
});
