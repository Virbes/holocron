import { describe, expect, test } from "vitest";

import { ApiError } from "../api/client";
import { errorMessage } from "./errorMessage";

describe("errorMessage", () => {
  test("resume un ApiError con el código HTTP", () => {
    expect(errorMessage(new ApiError(503, "upstream unavailable"))).toBe("HTTP 503");
  });
});
