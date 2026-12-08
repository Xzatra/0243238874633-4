import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useCarouselInteraction } from "./use-carousel-interaction";

afterEach(() => vi.useRealTimers());
describe("Carousel interaction", () => {
  it("releases the automatic rotation pause when the pointer becomes idle", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useCarouselInteraction());
    act(() => result.current.move());
    expect(result.current.active).toBe(true);
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.active).toBe(false);
  });
  it("keeps rotation paused throughout a held drag", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useCarouselInteraction());
    act(() => result.current.move());
    act(() => result.current.hold());
    act(() => vi.advanceTimersByTime(6000));
    expect(result.current.active).toBe(true);
    act(() => result.current.release());
    expect(result.current.active).toBe(false);
  });
});