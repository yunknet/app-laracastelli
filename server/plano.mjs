import { randomUUID } from "node:crypto";

const object = (v) => v && typeof v === "object" && !Array.isArray(v);
const day = (d) => typeof d === "string" && /^\d{4}-\d\d-\d\d$/.test(d);
const between = (v, min, max) => Number.isFinite(v) && v >= min && v <= max;
const abc = (t) => ["A", "B", "C"].includes(t);
const strings = (v) =>
  Array.isArray(v) && v.every((s) => typeof s === "string");
const fields = new Set([
  "p",
  "r",
  "passo",
  "hist",
  "ses",
  "carga",
  "agua",
  "ref",
  "med",
  "ts",
]);
export function validPlan(d) {
  if (
    !object(d) ||
    Object.keys(d).some((k) => !fields.has(k)) ||
    !object(d.r) ||
    !Number.isInteger(d.passo) ||
    !between(d.passo, 0, 4) ||
    !Number.isSafeInteger(d.ts)
  )
    return false;
  if (
    !["lgpd", "ciente"].every((k) => strings(d.r[k]) && d.r[k].includes("sim"))
  )
    return false;
  const p = d.p;
  if (
    !object(p) ||
    typeof p.nome !== "string" ||
    !p.nome.trim() ||
    !day(p.nasc) ||
    !between(p.peso, 30, 250) ||
    !between(p.alt, 130, 210) ||
    ![3, 4, 5].includes(p.dias) ||
    !["def", "massa"].includes(p.obj) ||
    !["manha", "tarde", "noite"].includes(p.hora) ||
    !["parq", "cond", "dor", "restr", "nao"].every((k) => strings(p[k])) ||
    p.parq.length !== 7 ||
    !p.parq.every((v) => ["s", "n"].includes(v)) ||
    !p.dor.every((v) => ["lombar", "ombro", "joelho"].includes(v)) ||
    typeof p.remedio !== "string" ||
    !object(p.trocas)
  )
    return false;
  if (
    !["carga", "agua", "ref"].every((k) => object(d[k])) ||
    !Object.values(d.agua).every((v) => between(v, 0, 100000)) ||
    !Object.values(d.ref).every(strings)
  )
    return false;
  if (
    !Array.isArray(d.med) ||
    !d.med.every(
      (m) =>
        day(m?.d) &&
        between(m.peso, 30, 250) &&
        ["cint", "quad"].every(
          (k) => m[k] === undefined || between(m[k], 40, 220),
        ),
    )
  )
    return false;
  if (
    !Array.isArray(d.hist) ||
    !d.hist.every((h) => day(h?.d) && abc(h.t) && between(h.min, 1, 240))
  )
    return false;
  return (
    d.ses === null ||
    (abc(d.ses?.t) &&
      Number.isSafeInteger(d.ses.ini) &&
      object(d.ses.f) &&
      Object.values(d.ses.f).every(
        (v) => Array.isArray(v) && v.every(Number.isInteger),
      ))
  );
}

export function registerPlans(app, { auth, db, temporary }) {
  app.use("/api/plano", auth, async (req, res, next) => {
    if (await temporary(req.user.id))
      return res
        .status(403)
        .json({ error: "Crie sua senha antes de acessar o plano." });
    const row = await db.get(
      "SELECT body FROM planos WHERE user_id=?",
      req.user.id,
    );
    req.previous = row?.body;
    const stored = JSON.parse(row?.body || "null");
    req.revision = stored?.revision || "initial";
    req.plan = stored?.revision ? stored.plan : stored;
    if (req.method !== "GET" && req.get("If-Match") !== req.revision)
      return res
        .status(409)
        .json({
          error:
            "O plano mudou em outra tela. Recarregue a página antes de continuar.",
        });
    next();
  });
  app.get("/api/plano", (req, res) =>
    res.json({ plano: req.plan, revision: req.revision }),
  );
  const write = async (req, res) => {
    const plan = req.method === "DELETE" ? null : req.body;
    if (req.method !== "DELETE" && !validPlan(plan))
      return res
        .status(400)
        .json({ error: "Confira os dados e a autorização da anamnese." });
    const revision = randomUUID(),
      body = JSON.stringify({ revision, plan });
    // Um marcador vazio após exclusão impede que uma aba antiga restaure os dados.
    const result = req.previous
      ? await db.run(
          "UPDATE planos SET body=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND body=?",
          body,
          req.user.id,
          req.previous,
        )
      : await db.run(
          "INSERT INTO planos(user_id,body) VALUES(?,?) ON CONFLICT(user_id) DO NOTHING",
          req.user.id,
          body,
        );
    if (!result.changes)
      return res
        .status(409)
        .json({ error: "Outra tela alterou o plano. Recarregue a página." });
    res.json({ ok: true, revision });
  };
  app.put("/api/plano", write);
  app.delete("/api/plano", write);
}
