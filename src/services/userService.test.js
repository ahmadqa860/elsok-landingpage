import http from "./httpService";
import userService from "./userService";

jest.mock("./httpService", () => ({
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  patch: jest.fn(),
  delete: jest.fn(),
}));

describe("userService.register", () => {
  beforeEach(() => {
    localStorage.clear();
    http.post.mockReset();
  });

  it("creates a new account and stores the auth token", async () => {
    http.post.mockResolvedValue({
      data: { success: { token: "test-token" } },
    });

    await userService.register({
      email: "new.user@example.com",
      password: "secret123",
      password_confirmation: "secret123",
    });

    expect(http.post).toHaveBeenCalledWith(expect.stringContaining("/api/register"), {
      email: "new.user@example.com",
      password: "secret123",
      password_confirmation: "secret123",
    });
    expect(localStorage.getItem("elsok-token")).toBe("test-token");
  });
});
