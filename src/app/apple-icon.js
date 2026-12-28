import { ImageResponse } from "next/og";

// Home-screen icon for iPhones and iPads: the "Nin." logo.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#141414", color: "#ffffff", fontSize: 64, fontWeight: 700, letterSpacing: "-0.04em" }}>
        Nin<span style={{ color: "#DBD34C" }}>.</span>
      </div>
    ),
    size
  );
}
