import dotenv from "dotenv";
dotenv.config({ path: "./.env" }); 

import request from "supertest";
import express from "express";
import jwt from "jsonwebtoken";
import userRoutes from "../routes/users.js";

const app = express();
app.use(express.json());
app.use("/api/users", userRoutes);

console.log("JWT_SECRET loaded:", process.env.JWT_SECRET); // 👈 pour vérifier

const token = jwt.sign(
  { id: 1, username: "amin", role: "manager" },
  process.env.JWT_SECRET
);

describe("Users API", () => {
  it("should return 401 when no token is provided", async () => {
    const res = await request(app).get("/api/users");
    expect(res.statusCode).toBe(401);
  });

  it("should return 200 and list users when token is provided", async () => {
    const res = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
