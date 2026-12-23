// Reads a floor-plan image with a vision model for the "Upload your plan" page.
// The page sends only the image; the instructions live here so the endpoint cannot be used
// as a general-purpose AI proxy.
const ROOMS = "majlis|living|dining|kitchen|bedroom|bath|hall|office|laundry|store|outdoor";
const ITEMS =
  "sofa|armchair|coffee_table|side_table|dining_table|bed|nightstand|wardrobe|dresser|tv_unit|desk|chair|console|shelf|kitchen_counter|island|fridge|stove|sink|basin|toilet|bathtub|shower|washer|plant|rug|stairs|car";

const PROMPT = `You are an architect's assistant. The image is an architectural floor plan (it may contain a legend, labels or a facade picture; analyse only the plan drawing).
Read it carefully and report every room and every piece of furniture and fixture that is DRAWN, where it is drawn.
All boxes are [x0,y0,x1,y1] in a 0-1000 coordinate system relative to the whole image (x to the right, y downwards). x comes first.
Return ONLY one JSON object, no other text:
{"kind":"villa"|"apartment",
 "width_m": number (real width of the building outline in metres, from written dimensions if present, otherwise estimate from door and furniture sizes),
 "front":"bottom"|"top"|"left"|"right" (side of the drawing with the main entrance),
 "rooms":[{"type":one of ${ROOMS},"box":[...]}],
 "items":[{"type":one of ${ITEMS},"box":[...],"face":"up"|"down"|"left"|"right"}],
 "doors":[{"box":[...]}]}
Rules:
- "face" is the direction the front of the piece looks: a sofa or bed faces away from its back or headboard; a cabinet, counter, TV unit, toilet or basin faces away from the wall behind it.
- A dining table box includes its chairs; do not list those chairs separately.
- Split an L-shaped or U-shaped sofa or kitchen into one straight box per side.
- Boxes must be tight around each drawn piece and stay inside its room.
- Use room labels or legend numbers to decide room types.
- If a room has no drawn furniture, list the room and no items for it. Do not invent items that are not drawn.
- "doors" are door openings in walls.`;

const MAX_IMAGE_CHARS = 6_000_000; // base64, about 4.5 MB of image
const TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const TIMEOUT_MS = 45_000;
// Worth trying the next model: it is retired, over quota, or overloaded.
const TRY_NEXT = new Set([404, 429, 500, 503]);

const reply = (status, body, origin) =>
  new Response(body === null ? null : JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      vary: "origin",
      ...(origin && {
        "access-control-allow-origin": origin,
        "access-control-allow-methods": "POST",
        "access-control-allow-headers": "content-type",
      }),
    },
  });

const readImage = async (request) => {
  if (Number(request.headers.get("content-length")) > MAX_IMAGE_CHARS + 1000) return { status: 413 };
  let body;
  try {
    body = await request.json();
  } catch {
    return { status: 400 };
  }
  const { image, media_type: mediaType } = body ?? {};
  if (typeof image !== "string" || !image || !TYPES.has(mediaType)) return { status: 400 };
  if (image.length > MAX_IMAGE_CHARS) return { status: 413 };
  return { image, mediaType };
};

const askModel = (env, model, { image, mediaType }) =>
  fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ parts: [{ text: PROMPT }, { inline_data: { mime_type: mediaType, data: image } }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.1 },
    }),
  });

// MODEL is a comma-separated list, best first.
const askAny = async (env, input) => {
  let upstream;
  for (const model of env.MODEL.split(",")) {
    try {
      upstream = await askModel(env, model, input);
    } catch (error) {
      console.error("model unavailable", model, error.name);
      upstream = new Response("", { status: 503 });
      continue;
    }
    if (upstream.ok || !TRY_NEXT.has(upstream.status)) break;
    console.error("model unavailable", model, upstream.status);
  }
  return upstream;
};

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin") ?? "";
    if (!env.ALLOWED_ORIGINS.split(",").includes(origin)) return reply(403, { error: "origin" });
    if (request.method === "OPTIONS") return reply(204, null, origin);
    if (request.method !== "POST") return reply(405, { error: "method" }, origin);

    if (env.LIMITER) {
      const { success } = await env.LIMITER.limit({ key: request.headers.get("cf-connecting-ip") ?? "unknown" });
      if (!success) return reply(429, { error: "busy" }, origin);
    }

    const input = await readImage(request);
    if (input.status) return reply(input.status, { error: "image" }, origin);
    if (!env.GEMINI_API_KEY) return reply(503, { error: "not_configured" }, origin);

    try {
      const upstream = await askAny(env, input);
      if (!upstream.ok) {
        console.error("model error", upstream.status, (await upstream.text()).slice(0, 500));
        return reply(upstream.status === 429 ? 429 : 502, { error: "model" }, origin);
      }
      const data = await upstream.json();
      const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("");
      if (!text) return reply(502, { error: "empty" }, origin);
      return reply(200, { text }, origin);
    } catch (error) {
      console.error("model request failed", error.message);
      return reply(502, { error: "model" }, origin);
    }
  },
};
