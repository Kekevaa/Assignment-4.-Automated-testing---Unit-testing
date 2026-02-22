import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import request from "supertest";
import express, { Express, Request, Response } from "express";

vi.mock("../controllers/dogController", () => ({
  getDogImage: vi.fn(async (_req: Request, res: Response) => {
    res.json({
      success: true,
      data: {
        imageUrl: "https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
        status: "success",
      },
    });
  }),
}));
    import dogRoutes from "../routes/dogRoutes";
    describe("dogRoutes positive test", () => {
    let app: Express;
    beforeEach(() => {
        app = express();
        app.use("/api/dogs", dogRoutes);
    });
    afterEach(() => {
        vi.clearAllMocks();
        vi.resetAllMocks();
    });
    it("GET /api/dogs/random returns 200 and success true", async () => {
        const response = await request(app).get("/api/dogs/random");
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.imageUrl).toContain(
        "https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg"
        );
    });
});