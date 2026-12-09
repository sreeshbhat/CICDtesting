const request = require("supertest");
const app = require("./app");

test("GET / should return a JSON response with a message", async () => {
  const response = await request(app).get("/");
  expect(response.status).toBe(200);
  expect(response.body).toEqual({ message: "Hello, World!" });
});