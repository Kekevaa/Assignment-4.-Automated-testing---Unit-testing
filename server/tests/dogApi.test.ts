import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import request from "supertest";
import express, { Express, Request, Response } from "express";

vi.mock("../controllers/dogController", () => ({
  getDogImage: vi.fn(async (_req: Request, res: Response) => {
    res.status(500).json({
      success: false,
      error: "Failed to fetch dog image: Network error",
    });
  }),
}));
    import dogRoutes from "../routes/dogRoutes";
    describe("dogRoutes negative test", () => {
    let app: Express;
    beforeEach(() => {
        app = express();
        app.use("/api/dogs", dogRoutes);
    });
    afterEach(() => {
        vi.clearAllMocks();
        vi.resetAllMocks();
    });
    it("GET /api/dogs/random returns 500 and error JSON", async () => {
        const response = await request(app).get("/api/dogs/random");
        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.error).toBe(
        "Failed to fetch dog image: Network error"
        );
    });
});
