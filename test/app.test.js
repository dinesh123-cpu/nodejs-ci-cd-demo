
const request = require("supertest");
const app = require("../app");

describe("Node.js API Testing", () => {

    test("GET / should return welcome message", async () => {

        const response = await request(app).get("/");

        expect(response.status).toBe(200);

        expect(response.body.message).toBe(
            "Welcome to Node.js CI/CD Practice"
        );
    });

    test("GET /add should return sum", async () => {

        const response = await request(app)
            .get("/add?a=10&b=20");

        expect(response.status).toBe(200);

        expect(response.body.result).toBe(30);
    });

});
