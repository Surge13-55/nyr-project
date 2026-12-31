export async function onRequest({ request, env }) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  if (!env.DB) {
    return new Response(JSON.stringify({ error: "Database is not configured" }), {
      status: 503,
      headers
    });
  }

  if (request.method === "POST") {
    try {
      const body = await request.json();
      const name = typeof body.name === "string" ? body.name.trim() : "";

      if (name.length < 2 || name.length > 60) {
        return new Response(JSON.stringify({ error: "Invalid name" }), {
          status: 400,
          headers
        });
      }

      await env.DB.prepare(
        "INSERT INTO gifts (username, created_at) VALUES (?, ?)"
      ).bind(name, new Date().toISOString()).run();

      return new Response(JSON.stringify({ ok: true }), {
        status: 201,
        headers
      });

    } catch (error) {
      return new Response(JSON.stringify({ error: "Could not save request" }), {
        status: 400,
        headers
      });
    }
  }

  if (request.method === "GET") {
    const supplied = request.headers.get("Authorization") || "";
    const expected = `Bearer ${env.ADMIN_PASSWORD || ""}`;

    if (!env.ADMIN_PASSWORD || supplied !== expected) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers
      });
    }

    const { results } = await env.DB.prepare(
      "SELECT id, username AS name, created_at FROM gifts ORDER BY id DESC LIMIT 500"
    ).all();

    return new Response(JSON.stringify({ gifts: results || [] }), {
      status: 200,
      headers
    });
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), {
    status: 405,
    headers: { ...headers, "Allow": "GET, POST" }
  });
}