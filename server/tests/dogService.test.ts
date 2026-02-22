import { getRandomDogImage } from "../services/dogService";
import { describe, it, expect, vi, beforeEach } from "vitest";

describe("dogService positive test", () => {
    const mockedApiResponse = {
        message: "https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg",
        status: "success",
    }
    beforeEach(() => {
        vi.clearAllMocks();
        global.fetch = vi.fn().mockResolvedValue({
        ok: true, 
        json: vi.fn().mockResolvedValue(mockedApiResponse),
        } as any)
    });
    it("should return imageUrl and success status and call fetch once", async () => {
        const result = await getRandomDogImage();
        expect(result.imageUrl).toBe(mockedApiResponse.message); 
        expect(result.status).toBe("success");
        expect(global.fetch).toHaveBeenCalledOnce(); 
    })
    })
    describe("dogService negative test", () => {
    it("should throw an error when fetch returns ok: false", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    } as any);
    await expect(getRandomDogImage()).rejects.toThrow(
      "Dog API returned status 500" 
    )
    expect(global.fetch).toHaveBeenCalledOnce() 
  })
})