function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=UTF-8",
      "cache-control": "no-store"
    }
  });
}

function cleanName(value) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, 20);
}

async function getLeaderboard(db) {
  const result = await db.prepare(`
    SELECT player_name AS name,
           score,
           completion_time AS timeMs,
           created_at AS createdAt
    FROM (
      SELECT player_name,
             score,
             completion_time,
             created_at,
             id,
             ROW_NUMBER() OVER (
               PARTITION BY player_name
               ORDER BY score DESC,
                        completion_time ASC,
                        id ASC
             ) AS rn
      FROM results
    )
    WHERE rn = 1
    ORDER BY score DESC,
             timeMs ASC,
             name COLLATE NOCASE ASC
    LIMIT 10
  `).all();

  return result.results || [];
}

async function getHighestScore(db) {
  const result = await db.prepare(`
    SELECT COALESCE(MAX(score), 0) AS highestScore
    FROM results
  `).first();

  return Number(result?.highestScore || 0);
}

async function api(request, env) {
  if (!env.DB) {
    return json({
      error: "D1 binding DB غير موجود."
    }, 500);
  }

  if (request.method === "GET") {
    try {
      const [leaderboard, highestScore] = await Promise.all([
        getLeaderboard(env.DB),
        getHighestScore(env.DB)
      ]);

      return json({
        leaderboard,
        highestScore
      });
    } catch (e) {
      return json({
        error: "تعذر قراءة النتائج."
      }, 500);
    }
  }

  if (request.method === "POST") {
    try {
      const body = await request.json();

      const name = cleanName(body?.name);
      const score = Number(body?.score);
      const completionTimeMs = Number(body?.completionTimeMs);

      if (!name) {
        return json({
          error: "اسم المتسابق مطلوب."
        }, 400);
      }

      if (
        !Number.isInteger(score) ||
        score < 0 ||
        score > 1000000000
      ) {
        return json({
          error: "النقاط غير صحيحة."
        }, 400);
      }

      if (
        !Number.isFinite(completionTimeMs) ||
        completionTimeMs < 0 ||
        completionTimeMs > 86400000
      ) {
        return json({
          error: "وقت الإنجاز غير صحيح."
        }, 400);
      }
if (score < 170) {
  const [leaderboard, highestScore] = await Promise.all([
    getLeaderboard(env.DB),
    getHighestScore(env.DB)
  ]);

  return json({
    ok: true,
    saved: false,
    leaderboard,
    highestScore
  });
}
      await env.DB.prepare(`
        INSERT INTO results
          (player_name, score, completion_time)
        VALUES (?, ?, ?)
      `)
      .bind(
        name,
        score,
        Math.round(completionTimeMs)
      )
      .run();

      const [leaderboard, highestScore] = await Promise.all([
        getLeaderboard(env.DB),
        getHighestScore(env.DB)
      ]);

      return json({
        ok: true,
        leaderboard,
        highestScore
      });

    } catch (e) {
      return json({
        error: "تعذر حفظ النتيجة."
      }, 500);
    }
  }

  return json({
    error: "Method not allowed"
  }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      url.pathname === "/api/results" ||
      url.pathname === "/api/results/"
    ) {
      return api(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};
