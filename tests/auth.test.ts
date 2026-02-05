import request from "supertest";
import app from "./../src/app";
import { expect } from "chai";

describe("GET /api/v1/auth/health", () => {
  it("should return 200 OK", async () => {
    const res = await request(app).get("/api/v1/auth/health");
    expect(res.status).to.equal(200);
  });
});
