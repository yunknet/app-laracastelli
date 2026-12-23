/* Figuras animadas dos exercícios: posição inicial (a) e final (b); o cotovelo e o joelho são calculados. */
{
  const N = 6,
    L = { u: 21, f: 21, t: 31, s: 31 };
  const ik = (A, B, l1, l2, s) => {
    let dx = B[0] - A[0],
      dy = B[1] - A[1],
      d = Math.hypot(dx, dy) || 1,
      m = Math.min(d, l1 + l2 - 0.1);
    const a = (l1 * l1 - l2 * l2 + m * m) / (2 * m),
      h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    return [
      A[0] + (dx / d) * a - (dy / d) * h * s,
      A[1] + (dy / d) * a + (dx / d) * h * s,
    ];
  };
  const lp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const P = (a) => a.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
  /* lado: s ombro, w mão, p quadril, a tornozelo, t ponta do pé (relativa); eb/kb = lado da dobra; m = parte trabalhada */
  const S = {
    bike: {
      a: { s: [92, 42], w: [126, 62], p: [78, 80], a: [104, 128], t: [10, 2] },
      b: { s: [92, 42], w: [126, 62], p: [78, 80], a: [100, 106], t: [10, 4] },
      a2: [
        [100, 106],
        [104, 128],
      ],
      eb: -1,
      kb: -1,
      m: "coxa",
      eq: "M78 88V108L104 118L126 66M104 118L78 134M126 66L136 134M66 88H90",
      c: [
        [136, 122, 15],
        [70, 122, 15],
      ],
    },
    leg: {
      a: { s: [40, 82], w: [72, 112], p: [70, 112], a: [112, 70], t: [-8, -8] },
      b: { s: [40, 82], w: [72, 112], p: [70, 112], a: [93, 90], t: [-8, -8] },
      eb: 1,
      kb: -1,
      m: "coxa",
      eq: "M28 82L66 124H88M66 124V138M100 128L158 70",
      mv: [
        [
          [104, 54],
          [128, 78],
        ],
        [
          [85, 74],
          [109, 98],
        ],
      ],
    },
    ext: {
      a: { s: [74, 46], w: [84, 90], p: [80, 88], a: [112, 118], t: [9, 3] },
      b: { s: [74, 46], w: [84, 90], p: [80, 88], a: [141, 86], t: [3, -9] },
      eb: 1,
      kb: -1,
      m: "coxa",
      eq: "M62 38L70 98H106M88 98V138M70 138H106",
      rolo: [
        [118, 112],
        [138, 78],
      ],
    },
    hack: {
      a: { s: [58, 38], w: [74, 50], p: [84, 72], a: [120, 120], t: [9, -6] },
      b: { s: [74, 59], w: [90, 71], p: [100, 93], a: [120, 120], t: [9, -6] },
      eb: 1,
      kb: -1,
      m: "coxa",
      eq: "M106 138L140 114M36 24L106 116M36 24V138M36 138H140",
      mv: [
        [
          [48, 42],
          [78, 82],
        ],
        [
          [64, 63],
          [94, 103],
        ],
      ],
    },
    stiff: {
      a: { s: [95, 34], w: [101, 75], p: [95, 73], a: [95, 134], t: [11, 3] },
      b: { s: [122, 62], w: [116, 102], p: [82, 77], a: [95, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "post",
      peso: 1,
    },
    flex: {
      a: { s: [48, 90], w: [40, 116], p: [90, 92], a: [151, 94], t: [6, 6] },
      b: { s: [48, 90], w: [40, 116], p: [90, 92], a: [127, 62], t: [4, -9] },
      eb: 1,
      kb: 1,
      m: "post",
      eq: "M34 102H118M50 102V138M106 102V138M38 138H120",
      rolo: [
        [148, 86],
        [119, 60],
      ],
    },
    pantpe: {
      a: {
        s: [95, 34],
        w: [108, 60],
        p: [95, 74],
        a: [95, 134],
        ta: [108, 130],
      },
      b: {
        s: [95, 23],
        w: [108, 49],
        p: [95, 63],
        a: [96, 122],
        ta: [108, 130],
      },
      eb: 1,
      kb: -1,
      m: "pant",
      eq: "M100 134H122V140M60 140H150M136 20V140",
      mv: [
        [
          [84, 28],
          [136, 28],
        ],
        [
          [84, 17],
          [136, 17],
        ],
      ],
    },
    pantsen: {
      a: {
        s: [70, 50],
        w: [98, 80],
        p: [76, 92],
        a: [104, 124],
        ta: [117, 121],
      },
      b: {
        s: [70, 50],
        w: [98, 74],
        p: [76, 92],
        a: [105, 113],
        ta: [117, 121],
      },
      eb: 1,
      kb: -1,
      m: "pant",
      eq: "M58 100H92M74 100V138M110 126H128V138M50 138H140",
      mv: [
        [
          [92, 86],
          [116, 86],
        ],
        [
          [92, 76],
          [116, 76],
        ],
      ],
    },
    cardio: {
      a: { s: [97, 36], w: [116, 56], p: [95, 76], a: [114, 132], t: [10, -2] },
      b: { s: [97, 36], w: [84, 64], p: [95, 76], a: [78, 130], t: [9, 5] },
      a2: [
        [78, 130],
        [114, 132],
      ],
      w2: [
        [84, 64],
        [116, 56],
      ],
      eb: 1,
      kb: -1,
      m: "coxa",
      eq: "M50 140H146L152 60L136 54",
    },
    sup45: {
      a: { s: [58, 72], w: [76, 58], p: [86, 104], a: [116, 134], t: [11, 3] },
      b: { s: [58, 72], w: [62, 31], p: [86, 104], a: [116, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "peito",
      eq: "M40 66L78 114H98M70 104V138M56 138H98",
      peso: 2,
    },
    supdec: {
      a: { s: [70, 54], w: [86, 70], p: [76, 96], a: [104, 134], t: [11, 3] },
      b: { s: [70, 54], w: [110, 66], p: [76, 96], a: [104, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "peito",
      eq: "M58 44L66 106H98M78 106V138M58 138H98",
      mv: [
        [
          [86, 60],
          [86, 78],
          [122, 24],
        ],
        [
          [110, 56],
          [110, 74],
          [122, 24],
        ],
      ],
    },
    pulley: {
      a: { s: [74, 58], w: [88, 19], p: [76, 100], a: [106, 134], t: [11, 3] },
      b: { s: [72, 58], w: [89, 56], p: [76, 100], a: [106, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "costas",
      eq: "M58 110H92M74 110V138M58 138H140V6H88M94 92H112",
      cabo: [88, 6],
      barra: 1,
    },
    remada: {
      a: {
        s: [66, 64],
        w: [106, 74],
        p: [64, 106],
        a: [122, 112],
        t: [4, -10],
      },
      b: { s: [62, 64], w: [78, 88], p: [64, 106], a: [122, 112], t: [4, -10] },
      eb: 1,
      kb: -1,
      m: "costas",
      eq: "M44 116H94M58 116V138M44 138H160V60M130 94V122",
      cabo: [160, 78],
      barra: 1,
    },
    pulldown: {
      a: { s: [92, 40], w: [126, 16], p: [80, 75], a: [86, 134], t: [11, 3] },
      b: { s: [92, 40], w: [103, 80], p: [80, 75], a: [86, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "costas",
      eq: "M150 6V140M60 140H160M150 6H138",
      cabo: [138, 6],
      barra: 1,
    },
    crunch: {
      a: {
        s: [58, 126],
        w: [44, 118],
        p: [100, 128],
        a: [134, 134],
        t: [11, 3],
      },
      b: {
        s: [66, 106],
        w: [56, 91],
        p: [100, 128],
        a: [134, 134],
        t: [11, 3],
      },
      eb: 1,
      kb: -1,
      m: "abd",
      eq: "M26 139H156",
    },
    obl: {
      a: {
        s: [58, 126],
        w: [44, 118],
        p: [100, 128],
        a: [134, 134],
        t: [11, 3],
      },
      b: {
        s: [68, 104],
        w: [108, 104],
        p: [100, 128],
        a: [134, 134],
        t: [11, 3],
      },
      eb: 1,
      kb: -1,
      m: "abd",
      eq: "M26 139H156",
    },
    scotch: {
      a: { s: [80, 58], w: [118, 86], p: [68, 98], a: [92, 134], t: [11, 3] },
      b: { s: [80, 58], w: [103, 53], p: [68, 98], a: [92, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "braco",
      eq: "M50 108H84M66 108V138M50 138H124M90 76L122 98M108 90V138",
      peso: 1,
    },
    rosca: {
      a: { s: [95, 34], w: [99, 75], p: [95, 73], a: [95, 134], t: [11, 3] },
      b: { s: [95, 34], w: [112, 42], p: [95, 73], a: [95, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "braco",
      peso: 2,
    },
    martelo: {
      a: { s: [95, 34], w: [99, 75], p: [95, 73], a: [95, 134], t: [11, 3] },
      b: { s: [95, 34], w: [112, 42], p: [95, 73], a: [95, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "braco",
      peso: 3,
    },
    corda: {
      a: { s: [92, 36], w: [114, 46], p: [86, 74], a: [88, 134], t: [11, 3] },
      b: { s: [92, 36], w: [104, 75], p: [86, 74], a: [88, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "braco",
      eq: "M146 6V140M60 140H156M146 6H116",
      cabo: [116, 6],
    },
    testa: {
      a: { s: [62, 92], w: [63, 50], p: [104, 94], a: [126, 134], t: [11, 3] },
      b: { s: [62, 92], w: [40, 64], p: [104, 94], a: [126, 134], t: [11, 3] },
      eb: 1,
      kb: -1,
      m: "braco",
      eq: "M34 104H112M50 104V138M98 104V138",
      peso: 2,
    },
    mergulho: {
      a: { s: [78, 56], w: [72, 96], p: [88, 96], a: [142, 132], t: [4, -10] },
      b: { s: [80, 72], w: [72, 96], p: [90, 114], a: [142, 132], t: [4, -10] },
      eb: 1,
      kb: -1,
      m: "braco",
      eq: "M36 100H76M44 100V138M70 100V138M30 139H160",
    },
    pernas: {
      a: { s: [80, 40], w: [100, 58], p: [82, 82], a: [88, 141], t: [9, 5] },
      b: { s: [80, 40], w: [100, 58], p: [82, 82], a: [142, 76], t: [4, -10] },
      eb: 1,
      kb: -1,
      m: "abd",
      eq: "M68 28V140M68 64H108M50 140H112",
    },
  };
  S.extuni = {
    ...S.ext,
    a2: [
      [112, 118],
      [112, 118],
    ],
  };
  /* frente: metade direita, espelhada */
  const F = {
    abd: {
      a: {
        s: [116, 50],
        e: [123, 70],
        w: [120, 90],
        p: [108, 94],
        k: [110, 108],
        a: [110, 134],
      },
      b: {
        s: [116, 50],
        e: [123, 70],
        w: [120, 90],
        p: [108, 94],
        k: [140, 104],
        a: [142, 132],
      },
      m: "coxa",
      eq: "M78 34H122V102H78ZM100 102V140",
      al: [
        [118, 108],
        [148, 104],
      ],
    },
    voador: {
      a: {
        s: [116, 54],
        e: [138, 58],
        w: [150, 40],
        p: [108, 94],
        k: [116, 108],
        a: [118, 134],
      },
      b: {
        s: [115, 54],
        e: [118, 68],
        w: [106, 50],
        p: [108, 94],
        k: [116, 108],
        a: [118, 134],
      },
      m: "peito",
      eq: "M80 36H120V102H80ZM100 102V140",
    },
    cruc: {
      a: {
        s: [116, 44],
        e: [121, 56],
        w: [108, 52],
        p: [108, 86],
        k: [112, 112],
        a: [118, 136],
      },
      b: {
        s: [116, 44],
        e: [138, 50],
        w: [158, 44],
        p: [108, 86],
        k: [112, 112],
        a: [118, 136],
      },
      m: "peito",
      eq: "M84 12H116V100H84Z",
      peso: 1,
    },
    desenv: {
      a: {
        s: [116, 54],
        e: [136, 62],
        w: [134, 42],
        p: [108, 94],
        k: [116, 108],
        a: [118, 134],
      },
      b: {
        s: [116, 52],
        e: [128, 34],
        w: [122, 14],
        p: [108, 94],
        k: [116, 108],
        a: [118, 134],
      },
      m: "ombro",
      eq: "M82 38H118V102H82ZM100 102V140",
      peso: 1,
    },
    lateral: {
      a: {
        s: [115, 42],
        e: [120, 63],
        w: [122, 83],
        p: [107, 80],
        k: [109, 107],
        a: [110, 134],
      },
      b: {
        s: [115, 42],
        e: [136, 41],
        w: [157, 40],
        p: [107, 80],
        k: [109, 107],
        a: [110, 134],
      },
      m: "ombro",
      peso: 1,
    },
  };
  const anim = (fr, mov) =>
    mov
      ? `<animate attributeName="points" dur="3.2s" repeatCount="indefinite" values="${[...fr, ...fr.slice(0, -1).reverse()].join(";")}"/>`
      : "";
  const poly = (fr, cl, mov) =>
    `<polyline class="${cl}" points="${fr[0]}">${anim(fr, mov)}</polyline>`;
  const ponto = (pts, r, cl, mov) =>
    `<polyline class="${cl}" style="stroke-width:${r * 2}" points="${P([pts[0], [pts[0][0] + 0.1, pts[0][1]]])}">${anim(
      pts.map((p) => P([p, [p[0] + 0.1, p[1]]])),
      mov,
    )}</polyline>`;
  window.figura = (id) => {
    const mov = !matchMedia("(prefers-reduced-motion:reduce)").matches,
      T = [...Array(N)].map((_, i) => {
        const t = i / (N - 1);
        return t * t * (3 - 2 * t);
      });
    let o = "";
    if (S[id]) {
      const d = S[id];
      const fr = T.map((t) => {
        const g = (k) => lp(d.a[k], d.b[k], t),
          s = g("s"),
          w = g("w"),
          p = g("p"),
          a = g("a"),
          toe = d.a.ta ? g("ta") : g("t").map((v, i) => v + a[i]);
        const l = Math.hypot(s[0] - p[0], s[1] - p[1]),
          u = [(s[0] - p[0]) / l, (s[1] - p[1]) / l],
          h = [s[0] + u[0] * 17, s[1] + u[1] * 17];
        const a2 = d.a2 && lp(d.a2[0], d.a2[1], t),
          w2 = d.w2 && lp(d.w2[0], d.w2[1], t);
        return {
          s,
          w,
          p,
          a,
          toe,
          h,
          e: ik(s, w, L.u, L.f, d.eb),
          k: ik(p, a, L.t, L.s, d.kb),
          a2,
          k2: a2 && ik(p, a2, L.t, L.s, d.kb),
          w2,
          e2: w2 && ik(s, w2, L.u, L.f, d.eb),
        };
      });
      const q = (f) => fr.map((z) => P(f(z))),
        hot = (k) => (d.m === k ? " on" : "");
      o +=
        `<path class="eq" d="${d.eq || "M50 140H150"}"/>` +
        (d.c || [])
          .map(
            (c) => `<circle class="eq" cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`,
          )
          .join("");
      if (d.mv)
        o += poly(
          T.map((t) => P(d.mv[0].map((v, i) => lp(v, d.mv[1][i], t)))),
          "eq forte",
          mov,
        );
      if (d.cabo)
        o += poly(
          q((z) => [d.cabo, z.w]),
          "cabo",
          mov,
        );
      if (d.a2)
        o += poly(
          q((z) => [z.p, z.k2, z.a2, [z.a2[0] + 9, z.a2[1] + 3]]),
          "perna longe",
          mov,
        );
      if (d.w2)
        o += poly(
          q((z) => [z.s, z.e2, z.w2]),
          "braco longe",
          mov,
        );
      o +=
        poly(
          q((z) => [z.p, z.k, z.a]),
          "perna",
          mov,
        ) +
        poly(
          q((z) => [z.a, z.toe]),
          "pe",
          mov,
        );
      o += poly(
        q((z) => [z.p, z.k]),
        "perna" + (d.m === "coxa" || d.m === "post" ? " on" : " roupa"),
        mov,
      );
      if (d.m === "pant")
        o += poly(
          q((z) => [z.k, z.a]),
          "perna on",
          mov,
        );
      o +=
        ponto(
          fr.map((z) => z.h),
          8,
          "cabeca",
          mov,
        ) +
        poly(
          q((z) => [
            z.h,
            [z.h[0] - (z.s[0] - z.p[0] < -20 ? -2 : 9), z.h[1] + 4],
            [z.h[0] - (z.s[0] - z.p[0] < -20 ? -4 : 12), z.h[1] + 13],
          ]),
          "cabelo",
          mov,
        );
      o += poly(
        q((z) => [z.s, z.p]),
        "tronco" + (["peito", "costas", "abd"].includes(d.m) ? " on" : ""),
        mov,
      );
      if (d.rolo)
        o += ponto(
          T.map((t) => lp(d.rolo[0], d.rolo[1], t)),
          5,
          "peso",
          mov,
        );
      o +=
        poly(
          q((z) => [z.s, z.e, z.w]),
          "braco",
          mov,
        ) +
        (d.m === "braco"
          ? poly(
              q((z) => [z.s, z.e]),
              "braco on",
              mov,
            )
          : "");
      if (d.peso === 1)
        o += ponto(
          fr.map((z) => z.w),
          8,
          "peso",
          mov,
        );
      if (d.peso === 2 || d.barra)
        o += ponto(
          fr.map((z) => z.w),
          5,
          "peso",
          mov,
        );
      if (d.peso === 3)
        o += poly(
          q((z) => [
            [z.w[0] - 3, z.w[1] - 9],
            [z.w[0] + 3, z.w[1] + 9],
          ]),
          "halter",
          mov,
        );
    } else {
      const d = F[id];
      o += `<path class="eq" d="${d.eq || "M50 140H150"}"/>`;
      for (const x of [1, -1]) {
        const fr = T.map((t) => {
            const z = {};
            for (const k in d.a) {
              const v = lp(d.a[k], d.b[k], t);
              z[k] = [100 + (v[0] - 100) * x, v[1]];
            }
            return z;
          }),
          q = (f) => fr.map((z) => P(f(z)));
        o +=
          poly(
            q((z) => [z.p, z.k, z.a]),
            "perna",
            mov,
          ) +
          poly(
            q((z) => [z.a, [z.a[0] + 4 * x, z.a[1] + 3]]),
            "pe",
            mov,
          ) +
          poly(
            q((z) => [z.p, z.k]),
            "perna" + (d.m === "coxa" ? " on" : " roupa"),
            mov,
          );
        if (d.al)
          o += poly(
            T.map((t) => {
              const v = lp(d.al[0], d.al[1], t);
              v[0] = 100 + (v[0] - 100) * x;
              return P([
                [v[0], v[1] - 9],
                [v[0], v[1] + 9],
              ]);
            }),
            "eq forte",
            mov,
          );
        d["_" + x] = fr;
      }
      const s = d.a.s[0] - 100,
        y = d.a.s[1],
        p = d.a.p;
      o += `<path class="tr${d.m === "peito" ? " on" : ""}" d="M${100 - s} ${y - 4}Q100 ${y - 9} ${100 + s} ${y - 4}L${p[0] + 2} ${p[1] + 4}H${198 - p[0]}Z"/><circle class="cab" cx="100" cy="${y - 22}" r="9"/><path class="cabf" d="M90 ${y - 20}Q89 ${y - 34} 100 ${y - 33}Q111 ${y - 34} 110 ${y - 20}Q106 ${y - 28} 100 ${y - 28}Q94 ${y - 28} 90 ${y - 20}"/>`;
      for (const x of [1, -1]) {
        const fr = d["_" + x],
          q = (f) => fr.map((z) => P(f(z)));
        o += poly(
          q((z) => [z.s, z.e, z.w]),
          "braco",
          mov,
        );
        if (d.m === "ombro")
          o += ponto(
            fr.map((z) => z.s),
            7,
            "braco on",
            mov,
          );
        if (d.peso)
          o += poly(
            q((z) => [
              [z.w[0] - 6, z.w[1]],
              [z.w[0] + 6, z.w[1]],
            ]),
            "halter",
            mov,
          );
      }
    }
    return `<svg class="fig" viewBox="14 -4 158 148" role="img" aria-label="Animação do movimento">${o}</svg>`;
  };
  window.figIds = [...Object.keys(S), ...Object.keys(F)];
}
