const request = require("supertest");
const app = require("../app")

describe("GET /", () => {
			//test cases
			it("should return 200 OK", async () => {
				const res = await supertest(app).get("/");
				expect(res.statusCode).toBe(200);
                expect(res.body).toBe({message: "hello world"});

			})
		})
