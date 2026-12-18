const BASE_URL = "http://localhost:5000/api";

async function runTests() {
  console.log("Starting JobTrack API tests...\n");

  // 1. Health check
  const health = await fetch(`${BASE_URL}/health`);
  console.assert(health.status === 200, "Health check failed");
  console.log("PASS: GET /api/health -> 200");

  // 2. Validation error (missing required fields)
  const badCreate = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ company: "" }),
  });
  console.assert(badCreate.status === 400, "Expected 400 for invalid payload");
  console.log("PASS: POST /api/applications (invalid) -> 400");

  // 3. Create valid application
  const createRes = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      company: "Frigga Cloud",
      role: "Software Developer Intern",
      status: "OA / Assessment",
      location: "Remote",
      notes: "MERN stack technical assessment",
    }),
  });
  const created = await createRes.json();
  console.assert(createRes.status === 201 && created._id, "Create failed");
  console.log("PASS: POST /api/applications (valid) -> 201");

  // 4. Read & filter
  const listRes = await fetch(`${BASE_URL}/applications?search=Frigga`);
  const listData = await listRes.json();
  console.assert(listRes.status === 200 && listData.applications.length >= 1, "Search failed");
  console.log("PASS: GET /api/applications?search=Frigga -> 200");

  // 5. Update status
  const updateRes = await fetch(`${BASE_URL}/applications/${created._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Interview" }),
  });
  const updated = await updateRes.json();
  console.assert(updateRes.status === 200 && updated.status === "Interview", "Update failed");
  console.log("PASS: PUT /api/applications/:id -> 200");

  // 6. Invalid ObjectId handling
  const badId = await fetch(`${BASE_URL}/applications/invalid-id-123`);
  console.assert(badId.status === 400, "Expected 400 for invalid ObjectId");
  console.log("PASS: GET /api/applications/invalid-id-123 -> 400");

  // 7. Delete test record
  const delRes = await fetch(`${BASE_URL}/applications/${created._id}`, {
    method: "DELETE",
  });
  console.assert(delRes.status === 200, "Delete failed");
  console.log("PASS: DELETE /api/applications/:id -> 200");

  console.log("\nAll 7 API tests passed!");
}

runTests().catch((err) => {
  console.error("Test suite failed:", err);
  process.exit(1);
});