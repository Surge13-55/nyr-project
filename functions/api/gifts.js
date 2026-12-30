function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return json({ error: "Database unavailable" }, 503);
  }

  try {
    const body = await request.json();
    const name = typeof body.name === "string"
      ? body.name.trim()
      : "";

    if (name.length < 2 || name.length > 60) {
      return json({ error: "Invalid name" }, 400);
    }

    await env.DB
      .prepare("INSERT INTO gifts (username) VALUES (?)")
      .bind(name)
      .run();

    return json({ success: true });
  } catch {
    return json({ error: "Could not save request" }, 500);
  }
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) {
    return json({ error: "Database unavailable" }, 503);
  }

  const password = env.ADMIN_PASSWORD;
  const authorization = request.headers.get("Authorization") || "";
  const suppliedPassword = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";

  if (!password) {
    return json({ error: "Admin password is not configured" }, 503);
  }

  if (suppliedPassword !== password) {
    return json({ error: "Unauthorized" }, 401);
  }

  try {
    const result = await env.DB
      .prepare(
        "SELECT id, username AS name, created_at FROM gifts ORDER BY id DESC"
      )
      .all();

    return json({ gifts: result.results || [] });
  } catch {
    return json({ error: "Could not load requests" }, 500);
  }
}
