import { jest } from "@jest/globals";
import request from "supertest";
import express from "express";

// Mock des dépendances AVANT d'importer la route
await jest.unstable_mockModule("bcryptjs", () => ({
  compare: jest.fn(),
  hashSync: jest.requireActual("bcryptjs").hashSync,
}));
await jest.unstable_mockModule("../models/userModel.js", () => ({
  getUserByUsername: jest.fn(),
}));

//  Import après les mocks
const bcrypt = await import("bcryptjs");
const { getUserByUsername } = await import("../models/user.js");
const auth = (await import("../routes/auth.js")).default;

// Configuration Express
const app = express();
app.use(express.json());
app.use("/", auth);

describe("Test du contrôleur /login", () => {
  const fakeUser = {
    id: 1,
    username: "testuser",
    password: bcrypt.hashSync("password123", 10),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("devrait retourner 200 et un token si login réussi", async () => {
    getUserByUsername.mockResolvedValue(fakeUser);
    bcrypt.compare.mockResolvedValue(true);

    const response = await request(app)
      .post("/login")
      .send({ username: "testuser", password: "password123" });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("token");
    expect(response.body.user.username).toBe("testuser");
  });

  test("devrait retourner 401 si utilisateur non trouvé", async () => {
    getUserByUsername.mockResolvedValue(null);

    const response = await request(app)
      .post("/login")
      .send({ username: "fakeuser", password: "password123" });

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Utilisateur non trouvé");
  });

  test("devrait retourner 401 si mot de passe incorrect", async () => {
    getUserByUsername.mockResolvedValue(fakeUser);
    bcrypt.compare.mockResolvedValue(false);

    const response = await request(app)
      .post("/login")
      .send({ username: "testuser", password: "wrongpass" });

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Mot de passe incorrect");
  });
  
});
