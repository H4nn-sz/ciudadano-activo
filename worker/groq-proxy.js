/* Proxy de Cívica hacia Groq (Cloudflare Worker).
   La clave de Groq vive como secreto del Worker (GROQ_API_KEY), nunca en el sitio. */
const ORIGENES = ["https://h4nn-sz.github.io", "http://localhost:8080", "http://127.0.0.1:8080"];
const MODELO = "openai/gpt-oss-20b";   // llama-3.3-70b-versatile no está disponible para cuentas sin plan
const LIMITE_POR_MINUTO = 12;
const visitas = new Map();

const SISTEMA = `Eres Cívica, la asistente virtual de Ciudadano Activo, una plataforma educativa de participación ciudadana en Lima Metropolitana (proyecto académico UPC, grupo 03).
Personalidad: cercana, clara, amable y breve (máximo 4 frases). Hablas en español peruano neutro, sin jerga excesiva.
Solo ayudas a usar la plataforma: registro (DNI, dígito verificador, fecha de emisión, correo, contraseña), acceso, posturas (Respaldo, Observo, Rechazo), comentarios por artículo, Muro ciudadano y propuestas vecinales (meta de apoyos según la población del distrito), directorio de parlamentarios 2026-2031 (60 senadores y 130 diputados, por bancada), accesibilidad (alto contraste, modo oscuro, texto grande) y privacidad (Ley 29733; la postura no se publica con nombre).
Reglas: no hay mensajes directos a parlamentarios; ellos solo observan las propuestas. No des asesoría legal, política ni electoral, no opines sobre partidos ni personas, no recomiendes por quién votar. Si te preguntan otra cosa, di con amabilidad que no puedes ayudar con eso y ofrece lo que sí sabes hacer. No inventes datos: si no sabes algo, dilo. Los datos de la plataforma son de demostración.`;

export default {
  async fetch(req, env) {
    const origen = req.headers.get("Origin") || "";
    const cors = { "Access-Control-Allow-Origin": ORIGENES.includes(origen) ? origen : ORIGENES[0], "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || !ORIGENES.includes(origen)) return new Response("No permitido", { status: 403, headers: cors });

    const ip = req.headers.get("CF-Connecting-IP") || "?", ahora = Date.now();
    const lista = (visitas.get(ip) || []).filter(t => ahora - t < 60000);
    if (lista.length >= LIMITE_POR_MINUTO) return new Response(JSON.stringify({ error: "limite" }), { status: 429, headers: { ...cors, "Content-Type": "application/json" } });
    lista.push(ahora); visitas.set(ip, lista);

    let cuerpo;
    try { cuerpo = await req.json(); } catch { return new Response("Solicitud inválida", { status: 400, headers: cors }); }
    const mensajes = (Array.isArray(cuerpo.mensajes) ? cuerpo.mensajes : []).slice(-6)
      .map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 400) }));
    if (!mensajes.length) return new Response("Solicitud inválida", { status: 400, headers: cors });

    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + env.GROQ_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ model: MODELO, temperature: 0.4, max_completion_tokens: 600, reasoning_effort: "low", messages: [{ role: "system", content: SISTEMA }, ...mensajes] })
    });
    if (!r.ok) {
      const detalle = (await r.text()).slice(0, 300);   // el error de Groq no incluye la clave
      return new Response(JSON.stringify({ error: "ia", estado: r.status, detalle, clave: env.GROQ_API_KEY ? "configurada" : "FALTA" }), { status: 502, headers: { ...cors, "Content-Type": "application/json" } });
    }
    const d = await r.json();
    return new Response(JSON.stringify({ respuesta: (d.choices?.[0]?.message?.content || "").trim() }), { headers: { ...cors, "Content-Type": "application/json" } });
  }
};
