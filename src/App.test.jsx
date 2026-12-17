import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const shown = () => screen.getByText(/of 12$/).textContent;
const largeImage = () => screen.getByRole("main").querySelector("#large-image-container img");

describe("React Imager", () => {
  it("starts on the first photo, with 12 thumbnails", () => {
    render(<App />);
    expect(shown()).toBe("1 of 12");
    expect(largeImage().getAttribute("src")).toBe("images/car1.jpg");
    expect(screen.getAllByRole("button", { name: /^Show Fair Lady Z/ })).toHaveLength(12);
  });

  it("goes back and forward, and stops at each end", async () => {
    const user = userEvent.setup();
    render(<App />);
    const prev = screen.getByRole("button", { name: "Previous photo" });
    const next = screen.getByRole("button", { name: "Next photo" });
    expect(prev.disabled).toBe(true);

    await user.click(next);
    await user.click(next);
    expect(shown()).toBe("3 of 12");
    await user.click(prev);
    expect(shown()).toBe("2 of 12");

    for (let i = 0; i < 15; i++) await user.click(next).catch(() => {});
    expect(shown()).toBe("12 of 12");
    expect(next.disabled).toBe(true);
    expect(largeImage().getAttribute("src")).toBe("images/car12.jpg");
  });

  it("shows a photo when its thumbnail is clicked, and marks that thumbnail", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Show Fair Lady Z, photo 7" }));
    expect(shown()).toBe("7 of 12");
    expect(largeImage().getAttribute("src")).toBe("images/car7.jpg");
    const pressed = screen.getAllByRole("button", { pressed: true });
    expect(pressed.map((b) => b.getAttribute("aria-label"))).toEqual(["Show Fair Lady Z, photo 7"]);
  });

  it("random always picks a different photo", async () => {
    const user = userEvent.setup();
    render(<App />);
    const random = screen.getByRole("button", { name: "random" });

    // Math.random() of 0 would have picked the photo already shown (the first)
    vi.spyOn(Math, "random").mockReturnValue(0);
    await user.click(random);
    expect(shown()).toBe("2 of 12");

    // the highest value picks the last photo
    Math.random.mockReturnValue(0.9999);
    await user.click(random);
    expect(shown()).toBe("12 of 12");
  });
});
