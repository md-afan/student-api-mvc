import assert from "node:assert/strict";
import { once } from "node:events";
import app from "../src/app.js";

const server = app.listen(0, "127.0.0.1");

await once(server, "listening");

const baseURL =
    "http://127.0.0.1:" + server.address().port;

let passed = 0;

async function testAPI(method, path, status, body) {

    const response = await fetch(baseURL + path, {

        method,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(body)
    });

    assert.equal(response.status, status);

    console.log("PASS", method, path);

    passed++;

    return response.json();
}

try {

    await testAPI("GET", "/", 200);

    await testAPI("GET", "/students", 200);

    await testAPI("GET", "/students/1", 200);

    await testAPI("GET", "/students/99", 404);

    const student = await testAPI(
        "POST",
        "/students",
        201,
        {
            name: "Aman",
            course: "BCA"
        }
    );

    assert.equal(student.name, "Aman");

    await testAPI(
        "POST",
        "/students",
        400,
        {}
    );

    await testAPI(
        "PUT",
        "/students/1",
        200,
        {
            name: "MD Afan",
            course: "B.Tech"
        }
    );

    await testAPI(
        "PATCH",
        "/students/1",
        200,
        {
            course: "CSE"
        }
    );

    await testAPI(
        "GET",
        "/students?search=afan",
        200
    );

    await testAPI(
        "GET",
        "/students?sort=age",
        400
    );

    await testAPI(
        "DELETE",
        "/students/2",
        200
    );

    await testAPI(
        "GET",
        "/students/2",
        404
    );

    console.log(passed, "API tests passed");

} finally {

    server.close();

}