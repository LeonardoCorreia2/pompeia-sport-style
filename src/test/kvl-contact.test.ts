import { describe, expect, it } from "vitest";
import { ADDRESS_LINE, ADDRESS_MAPS_URL, WHATSAPP_DISPLAY, INSTAGRAM_URL, whatsappLink } from "@/lib/kvl";

describe("KVL contact info", () => {
  it("opens WhatsApp on the store number +55 14 99862-7245", () => {
    expect(whatsappLink()).toMatch(/^https:\/\/wa\.me\/5514998627245\?text=/);
    expect(WHATSAPP_DISPLAY).toBe("+55 14 99862-7245");
  });
  it("links to the store Instagram", () => {
    expect(INSTAGRAM_URL).toBe("https://www.instagram.com/lojakvl.ofc/");
  });
  it("shows the store address", () => {
    expect(ADDRESS_LINE).toBe("Av Senador Rodolfo Miranda 337, Centro Pompéia-SP");
    expect(new URL(ADDRESS_MAPS_URL).searchParams.get("query")).toBe("Av Senador Rodolfo Miranda 337, Centro Pompéia-SP");
  });
});
