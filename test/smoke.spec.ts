import { describe, expect, it, vi } from "vitest";
import { TableLogger } from "@/table-logger";

describe("TableLogger Smoke Test", () => {
  it("should log the message to the console", () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    const logger = new TableLogger();
    const testMessage = "Hello Vitest";

    logger.log(testMessage);

    expect(consoleSpy).toHaveBeenCalledWith(testMessage);
    expect(consoleSpy).toHaveBeenCalledTimes(1);

    consoleSpy.mockRestore();
  });
});
