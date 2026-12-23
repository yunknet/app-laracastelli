import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const source = (name) =>
  readFileSync(
    new URL("../public/novo/" + name + ".js", import.meta.url),
    "utf8",
  );
const { EX, PARQ, bloqueioTreino, bloqueioDieta } = vm.runInNewContext(
  source("dados") + "\n;({EX,PARQ,bloqueioTreino,bloqueioDieta})",
);
test("anamnese distingue restrições e respostas de triagem", () => {
  const p = { nasc: "1990-01-01", cond: [], parq: PARQ.map(() => "n") };
  assert.equal(p.parq.length, 7);
  assert.equal(bloqueioTreino(p).m.length, 0);
  p.parq[0] = "s";
  assert.ok(bloqueioTreino(p).m.length);
  p.cond = ["gest"];
  assert.ok(bloqueioTreino(p).fixo);
  assert.ok(bloqueioDieta(p).length);
});
test("todos os exercícios têm ilustração", () => {
  const window = {};
  vm.runInNewContext(source("figuras"), {
    window,
    matchMedia: () => ({ matches: false }),
  });
  for (const id of Object.keys(EX)) {
    assert.ok(window.figIds.includes(id), id);
    assert.match(window.figura(id), /<svg/);
  }
});
