import { afterEach, describe, expect, it, vi } from "vitest";

describe("constants", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("APIベースURLが空文字の場合はローカルAPIの既定値を使う", async () => {
    vi.stubEnv("VITE_API_BASE_URL", "");
    const { default: Const } = await import("@/constants/const");

    expect(Const.BACKEND_API.BASE_URL).toBe("http://localhost:8091");
  });

  it("JAR用ビルドでは環境変数にかかわらず同一オリジンAPIを使う", async () => {
    vi.stubEnv("MODE", "spring-boot");
    vi.stubEnv("VITE_ENABLE_BACKEND_API", "false");
    vi.stubEnv("VITE_API_BASE_URL", "https://api.limapul.com");
    const { default: Const } = await import("@/constants/const");

    expect(Const.BACKEND_API.ENABLED).toBe(true);
    expect(Const.BACKEND_API.BASE_URL).toBe("");
  });
});
