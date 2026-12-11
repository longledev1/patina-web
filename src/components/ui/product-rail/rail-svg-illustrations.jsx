import * as React from "react";
import { VB_W, VB_H } from "./constants";
import { mix } from "./rail-physics";

const CREW = "M80,34 C88,45 112,45 120,34";

export const ART = {
  tee: {
    front: {
      body: `${CREW} C132,36 146,40 156,45 C160,48 163,52 164,57 C158,72 152,88 152,102 L153,236 C128,241 72,241 47,236 L48,102 C48,88 42,72 36,57 C37,52 40,48 44,45 C54,40 68,36 80,34 Z`,
      sleeves: [
        "M44,45 C38,47 33,50 31,55 C24,64 17,76 13,92 C18,100 24,106 30,110 C35,106 42,102 48,102 C47,84 45,62 44,45 Z",
        "M156,45 C162,47 167,50 169,55 C176,64 183,76 187,92 C182,100 176,106 170,110 C165,106 158,102 152,102 C153,84 155,62 156,45 Z",
      ],
      under: "M80,34 C90,30 110,30 120,34 C112,45 88,45 80,34 Z",
      ribs: ["M80,34 C88,45 112,45 120,34 L124,36 C114,50 86,50 76,36 Z"],
      panels: [],
      seams: [
        "M80,34 C68,36 54,40 44,45",
        "M120,34 C132,36 146,40 156,45",
        "M48,102 C47,84 45,62 44,45",
        "M152,102 C153,84 155,62 156,45",
      ],
      stitches: [
        "M14,93 C19,101 25,106 30,109",
        "M186,93 C181,101 175,106 170,109",
        "M50,229 C74,233 126,233 150,229",
      ],
      folds: [
        "M40,56 C58,76 76,94 90,120",
        "M160,56 C142,76 124,94 110,120",
        "M70,126 C66,164 72,204 66,234",
        "M131,128 C135,164 129,204 134,234",
        "M100,112 C98,160 103,204 100,236",
        "M31,62 C27,74 23,84 21,96",
        "M169,62 C173,74 177,84 179,96",
        "M78,50 C88,58 112,58 122,50",
      ],
    },
    back: {
      body: "M80,34 C90,31 110,31 120,34 C132,36 146,40 156,45 C160,48 163,52 164,57 C158,72 152,88 152,102 L153,236 C128,241 72,241 47,236 L48,102 C48,88 42,72 36,57 C37,52 40,48 44,45 C54,40 68,36 80,34 Z",
      sleeves: [
        "M44,45 C38,47 33,50 31,55 C24,64 17,76 13,92 C18,100 24,106 30,110 C35,106 42,102 48,102 C47,84 45,62 44,45 Z",
        "M156,45 C162,47 167,50 169,55 C176,64 183,76 187,92 C182,100 176,106 170,110 C165,106 158,102 152,102 C153,84 155,62 156,45 Z",
      ],
      ribs: ["M80,34 C90,31 110,31 120,34 L121,38 C110,35 90,35 79,38 Z"],
      panels: [],
      seams: ["M80,34 C68,36 54,40 44,45", "M120,34 C132,36 146,40 156,45"],
      stitches: [
        "M14,93 C19,101 25,106 30,109",
        "M186,93 C181,101 175,106 170,109",
        "M50,229 C74,233 126,233 150,229",
      ],
      folds: [
        "M40,56 C60,74 80,88 96,104",
        "M160,56 C140,74 120,88 104,104",
        "M72,120 C68,164 74,204 68,234",
        "M128,122 C132,164 126,204 132,234",
        "M100,60 C98,150 102,200 100,236",
        "M31,62 C27,74 23,84 21,96",
        "M169,62 C173,74 177,84 179,96",
      ],
    },
  },
  knit: {
    front: {
      body: "M80,34 C88,46 112,46 120,34 L158,46 C162,52 163,60 163,70 L163,226 C140,231 60,231 37,226 L37,70 C37,60 38,52 42,46 Z",
      sleeves: [
        "M42,46 C32,52 27,62 26,76 L20,216 C26,221 36,222 44,219 L47,98 C46,80 45,62 42,46 Z",
        "M158,46 C168,52 173,62 174,76 L180,216 C174,221 164,222 156,219 L153,98 C154,80 155,62 158,46 Z",
      ],
      under: "M80,34 C90,30 110,30 120,34 C112,46 88,46 80,34 Z",
      ribs: [
        "M37,211 L163,211 L163,226 C140,231 60,231 37,226 Z",
        "M21,203 L45,206 L44,219 C36,222 26,221 20,216 Z",
        "M179,203 L155,206 L156,219 C164,222 174,221 180,216 Z",
        "M80,34 C88,46 112,46 120,34 L125,37 C115,53 85,53 75,37 Z",
      ],
      panels: [],
      seams: ["M47,98 C46,80 45,62 42,46", "M153,98 C154,80 155,62 158,46"],
      stitches: [],
      folds: [
        "M66,60 C62,110 70,160 64,210",
        "M134,62 C138,112 130,162 136,210",
        "M100,56 C98,110 102,160 100,210",
        "M33,80 C31,130 33,170 30,204",
        "M167,80 C169,130 167,170 170,204",
      ],
    },
    back: {
      body: "M80,34 C90,31 110,31 120,34 L158,46 C162,52 163,60 163,70 L163,226 C140,231 60,231 37,226 L37,70 C37,60 38,52 42,46 Z",
      sleeves: [
        "M42,46 C32,52 27,62 26,76 L20,216 C26,221 36,222 44,219 L47,98 C46,80 45,62 42,46 Z",
        "M158,46 C168,52 173,62 174,76 L180,216 C174,221 164,222 156,219 L153,98 C154,80 155,62 158,46 Z",
      ],
      ribs: [
        "M37,211 L163,211 L163,226 C140,231 60,231 37,226 Z",
        "M21,203 L45,206 L44,219 C36,222 26,221 20,216 Z",
        "M179,203 L155,206 L156,219 C164,222 174,221 180,216 Z",
        "M80,34 C90,31 110,31 120,34 L122,39 C110,35 90,35 78,39 Z",
      ],
      panels: [],
      seams: ["M47,98 C46,80 45,62 42,46", "M153,98 C154,80 155,62 158,46"],
      stitches: [],
      folds: [
        "M68,60 C64,110 70,160 66,210",
        "M132,62 C136,112 130,162 134,210",
        "M100,50 C99,110 101,160 100,210",
      ],
    },
  },
  hoodie: {
    front: {
      body: "M80,36 C88,47 112,47 120,36 L160,48 C164,54 165,62 165,72 L165,228 C141,233 59,233 35,228 L35,72 C35,62 36,54 40,48 Z",
      sleeves: [
        "M40,48 C30,54 25,64 24,80 L18,218 C24,223 35,224 43,221 L46,100 C45,82 43,64 40,48 Z",
        "M160,48 C170,54 175,64 176,80 L182,218 C176,223 165,224 157,221 L154,100 C155,82 157,64 160,48 Z",
      ],
      hood: "M72,42 C64,28 68,12 86,8 L114,8 C132,12 136,28 128,42 C116,30 84,30 72,42 Z",
      under: "M78,38 C88,31 112,31 122,38 C112,48 88,48 78,38 Z",
      ribs: [
        "M35,213 L165,213 L165,228 C141,233 59,233 35,228 Z",
        "M19,205 L45,208 L43,221 C35,224 24,223 18,218 Z",
        "M181,205 L155,208 L157,221 C165,224 176,223 182,218 Z",
      ],
      panels: [
        { d: "M62,148 L138,148 L150,196 L50,196 Z", t: 0.035 },
        { d: "M80,36 C76,46 80,56 92,60 L96,55 C88,52 84,45 85,38 Z", t: -0.12 },
        { d: "M120,36 C124,46 120,56 108,60 L104,55 C112,52 116,45 115,38 Z", t: -0.12 },
      ],
      seams: [
        "M62,148 L52,186",
        "M138,148 L148,186",
        "M46,100 C45,82 43,64 40,48",
        "M154,100 C155,82 157,64 160,48",
      ],
      stitches: ["M64,151 L136,151", "M51,193 L149,193"],
      folds: [
        "M68,64 C64,110 70,140 66,148",
        "M132,66 C136,110 130,140 134,148",
        "M100,62 C98,100 102,130 100,148",
        "M31,84 C29,130 31,170 28,206",
        "M169,84 C171,130 169,170 172,206",
        "M76,198 C74,204 76,208 74,212",
        "M124,198 C126,204 124,208 126,212",
      ],
      cords: ["M92,50 C91,72 89,88 90,104", "M108,50 C109,72 111,88 110,104"],
    },
    back: {
      body: "M80,36 C90,32 110,32 120,36 L160,48 C164,54 165,62 165,72 L165,228 C141,233 59,233 35,228 L35,72 C35,62 36,54 40,48 Z",
      sleeves: [
        "M40,48 C30,54 25,64 24,80 L18,218 C24,223 35,224 43,221 L46,100 C45,82 43,64 40,48 Z",
        "M160,48 C170,54 175,64 176,80 L182,218 C176,223 165,224 157,221 L154,100 C155,82 157,64 160,48 Z",
      ],
      ribs: [
        "M35,213 L165,213 L165,228 C141,233 59,233 35,228 Z",
        "M19,205 L45,208 L43,221 C35,224 24,223 18,218 Z",
        "M181,205 L155,208 L157,221 C165,224 176,223 182,218 Z",
      ],
      panels: [
        {
          d: "M76,36 C66,50 64,82 80,110 C88,120 112,120 120,110 C136,82 134,50 124,36 C112,30 88,30 76,36 Z",
          t: -0.06,
        },
      ],
      seams: ["M100,32 L100,118", "M46,100 C45,82 43,64 40,48", "M154,100 C155,82 157,64 160,48"],
      stitches: ["M80,108 C90,116 110,116 120,108"],
      folds: [
        "M70,120 C66,160 72,190 68,212",
        "M130,120 C134,160 128,190 132,212",
        "M31,84 C29,130 31,170 28,206",
        "M169,84 C171,130 169,170 172,206",
      ],
    },
  },
  shirt: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L158,45 C162,51 163,59 163,68 L162,236 C140,244 60,244 38,236 L37,68 C37,59 38,51 42,45 Z",
      sleeves: [
        "M42,45 C32,51 27,61 26,75 L20,218 C26,223 36,224 44,221 L47,96 C46,78 45,61 42,45 Z",
        "M158,45 C168,51 173,61 174,75 L180,218 C174,223 164,224 156,221 L153,96 C154,78 155,61 158,45 Z",
      ],
      under: "M80,34 C90,28 110,28 120,34 L118,40 C110,35 90,35 82,40 Z",
      ribs: [],
      panels: [
        { d: "M97,34 L103,34 L103,240 L97,240 Z", t: -0.05 },
        { d: "M100,34 L80,34 L84,48 L100,43 Z", t: 0.04 },
        { d: "M100,34 L120,34 L116,48 L100,43 Z", t: 0.04 },
        { d: "M54,92 L76,92 L76,122 L54,122 Z", t: -0.04 },
      ],
      seams: [
        "M47,96 C46,78 45,61 42,45",
        "M153,96 C154,78 155,61 158,45",
        "M54,92 L76,92",
        "M54,122 L76,122",
      ],
      stitches: ["M40,234 C64,242 136,242 160,234"],
      folds: [
        "M64,60 C60,110 68,160 62,210",
        "M136,62 C140,112 132,162 138,210",
        "M30,80 C28,130 30,170 27,204",
        "M170,80 C172,130 170,170 173,204",
      ],
      buttons: [
        [100, 52],
        [100, 84],
        [100, 116],
        [100, 148],
        [100, 180],
        [100, 212],
      ],
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L158,45 C162,51 163,59 163,68 L162,236 C140,244 60,244 38,236 L37,68 C37,59 38,51 42,45 Z",
      sleeves: [
        "M42,45 C32,51 27,61 26,75 L20,218 C26,223 36,224 44,221 L47,96 C46,78 45,61 42,45 Z",
        "M158,45 C168,51 173,61 174,75 L180,218 C174,223 164,224 156,221 L153,96 C154,78 155,61 158,45 Z",
      ],
      ribs: [],
      panels: [
        {
          d: "M80,34 C90,30 110,30 120,34 L122,46 C110,40 90,40 78,46 Z",
          t: 0.04,
        },
      ],
      seams: [
        "M38,70 L162,70",
        "M47,96 C46,78 45,61 42,45",
        "M153,96 C154,78 155,61 158,45",
      ],
      stitches: ["M40,234 C64,242 136,242 160,234"],
      folds: [
        "M66,74 C62,120 68,170 64,214",
        "M134,74 C138,120 132,170 136,214",
        "M100,74 C99,120 101,170 100,214",
        "M30,80 C28,130 30,170 27,204",
        "M170,80 C172,130 170,170 173,204",
      ],
    },
  },
  jacket: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L162,48 C166,54 167,61 167,72 L166,230 C140,234 60,234 34,230 L33,72 C33,61 34,54 38,48 Z",
      sleeves: [
        "M38,48 C28,54 24,64 23,78 L18,222 C25,226 35,226 43,223 L46,98 C45,80 43,62 38,48 Z",
        "M162,48 C172,54 176,64 177,78 L182,222 C175,226 165,226 157,223 L154,98 C155,80 157,62 162,48 Z",
      ],
      under: "M80,34 C90,28 110,28 120,34 L118,40 C110,35 90,35 82,40 Z",
      ribs: [],
      panels: [
        { d: "M98,34 L102,34 L102,232 L98,232 Z", t: -0.08 },
        { d: "M48,154 L78,154 L78,164 L48,164 Z", t: -0.05 },
        { d: "M122,154 L152,154 L152,164 L122,164 Z", t: -0.05 },
        { d: "M80,34 L72,48 L100,56 L100,34 Z", t: 0.05 },
        { d: "M120,34 L128,48 L100,56 L100,34 Z", t: 0.05 },
      ],
      seams: [
        "M36,76 C70,82 130,82 164,76",
        "M46,98 C45,80 43,62 38,48",
        "M154,98 C155,80 157,62 162,48",
        "M48,164 L78,164",
        "M122,164 L152,164",
      ],
      stitches: ["M35,224 L165,224", "M36,80 C70,86 130,86 164,80"],
      folds: [
        "M68,86 C64,140 70,190 66,220",
        "M132,86 C136,140 130,190 134,220",
        "M28,88 C26,140 28,180 25,210",
        "M172,88 C174,140 172,180 175,210",
      ],
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L162,48 C166,54 167,61 167,72 L166,230 C140,234 60,234 34,230 L33,72 C33,61 34,54 38,48 Z",
      sleeves: [
        "M38,48 C28,54 24,64 23,78 L18,222 C25,226 35,226 43,223 L46,98 C45,80 43,62 38,48 Z",
        "M162,48 C172,54 176,64 177,78 L182,222 C175,226 165,226 157,223 L154,98 C155,80 157,62 162,48 Z",
      ],
      ribs: [],
      panels: [
        {
          d: "M80,34 C90,30 110,30 120,34 L126,46 C110,39 90,39 74,46 Z",
          t: -0.04,
        },
      ],
      seams: [
        "M36,76 C70,82 130,82 164,76",
        "M46,100 C45,82 42,64 38,48",
        "M154,100 C155,82 158,64 162,48",
      ],
      stitches: ["M35,224 L165,224", "M36,80 C70,86 130,86 164,80"],
      folds: [
        "M70,90 C66,150 72,196 68,228",
        "M130,90 C134,150 128,196 132,228",
        "M30,92 C28,140 30,180 27,214",
        "M170,92 C172,140 170,180 173,214",
      ],
    },
  },
  coat: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L164,50 C168,56 169,63 169,74 L174,294 L26,294 L31,74 C31,63 32,56 36,50 Z",
      sleeves: [
        "M36,50 C26,56 22,66 21,82 L16,240 C23,244 34,244 42,241 L45,104 C44,86 40,66 36,50 Z",
        "M164,50 C174,56 178,66 179,82 L184,240 C177,244 166,244 158,241 L155,104 C156,86 160,66 164,50 Z",
      ],
      under: "M80,34 C90,28 110,28 120,34 L118,42 C110,37 90,37 82,42 Z",
      ribs: [],
      panels: [
        { d: "M100,128 L106,128 L106,294 L100,294 Z", t: -0.06 },
        { d: "M100,128 L80,34 C74,44 70,56 66,72 L76,78 L70,90 Z", t: 0.045 },
        { d: "M100,128 L120,34 C126,44 130,56 134,72 L124,78 L130,90 Z", t: 0.045 },
        { d: "M42,206 L84,206 L84,217 L42,217 Z", t: -0.05 },
        { d: "M116,206 L158,206 L158,217 L116,217 Z", t: -0.05 },
      ],
      seams: [
        "M100,128 L100,294",
        "M45,104 C44,86 40,66 36,50",
        "M155,104 C156,86 160,66 164,50",
        "M42,217 L84,217",
        "M116,217 L158,217",
      ],
      stitches: ["M28,288 L172,288"],
      folds: [
        "M60,96 C56,170 64,230 54,292",
        "M140,96 C144,170 136,230 146,292",
        "M84,140 C82,200 86,250 82,292",
        "M28,96 C26,150 28,200 24,236",
        "M172,96 C174,150 172,200 176,236",
      ],
      buttons: [
        [112, 146],
        [112, 180],
        [112, 214],
      ],
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L164,50 C168,56 169,63 169,74 L174,294 L26,294 L31,74 C31,63 32,56 36,50 Z",
      sleeves: [
        "M36,50 C26,56 22,66 21,82 L16,240 C23,244 34,244 42,241 L45,104 C44,86 40,66 36,50 Z",
        "M164,50 C174,56 178,66 179,82 L184,240 C177,244 166,244 158,241 L155,104 C156,86 160,66 164,50 Z",
      ],
      ribs: [],
      panels: [
        {
          d: "M80,34 C90,30 110,30 120,34 L124,48 C110,41 90,41 76,48 Z",
          t: 0.04,
        },
        { d: "M100,232 L106,232 L106,294 L100,294 Z", t: -0.07 },
      ],
      seams: [
        "M100,44 L100,294",
        "M45,104 C44,86 40,66 36,50",
        "M155,104 C156,86 160,66 164,50",
      ],
      stitches: ["M28,288 L172,288"],
      folds: [
        "M62,96 C58,170 66,230 56,292",
        "M138,96 C142,170 134,230 144,292",
        "M28,96 C26,150 28,200 24,236",
        "M172,96 C174,150 172,200 176,236",
      ],
    },
  },
};

export const KINDS = ["tee", "knit", "hoodie", "shirt", "jacket", "coat"];

export const SIDE = {
  tee: { hem: 240, long: false, hood: false, width: 0.23 },
  knit: { hem: 232, long: true, hood: false, width: 0.25 },
  hoodie: { hem: 234, long: true, hood: true, width: 0.33 },
  shirt: { hem: 244, long: true, hood: false, width: 0.25 },
  jacket: { hem: 234, long: true, hood: false, width: 0.27 },
  coat: { hem: 296, long: true, hood: false, width: 0.27 },
};

export function sideShapes(kind) {
  const side = SIDE[kind];
  const hem = side.hem;
  const cuff = side.long ? hem - 24 : 104;
  const body = `M86,60 C85,96 88,132 85,168 C83,196 84,${hem - 18} 85,${hem} C92,${hem + 5} 109,${hem + 5} 116,${hem} C117,${hem - 18} 118,196 116,168 C113,132 116,96 114,60 Z`;
  const sleeve = `M84,56 C84,47 90,43 100,43 C110,43 116,47 116,56 C117,${Math.round(cuff * 0.62)} 119,${cuff - 14} 119,${cuff - 2} C119,${cuff + 4} 116,${cuff + 7} 111,${cuff + 7} C100,${cuff + 8} 90,${cuff + 6} 83,${cuff + 2} C80,${cuff - 1} 80,${cuff - 6} 81,${cuff - 10} C83,${cuff - 24} 83,70 84,56 Z`;
  const hood = side.hood
    ? "M110,46 C128,36 138,54 134,76 C130,90 118,94 113,86 C113,74 112,60 110,46 Z"
    : null;
  return { body, sleeve, hood, cuff };
}

export function artFor(kind, side) {
  const entry = ART[kind];
  return side === "front" ? entry.front : entry.back;
}

export function silhouettePaths(art) {
  return [art.body, ...art.sleeves, ...(art.hood ? [art.hood] : [])];
}

const maskCache = /* @__PURE__ */ new Map();
export function silhouetteMask(kind, side) {
  const key = `${kind}:${side}`;
  const cached = maskCache.get(key);
  if (cached) return cached;
  const paths = silhouettePaths(artFor(kind, side))
    .map((d) => `<path d='${d}'/>`)
    .join("");
  const url = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${VB_W} ${VB_H}' preserveAspectRatio='xMidYMin meet'>${paths}</svg>`
  )}")`;
  maskCache.set(key, url);
  return url;
}

export function Defs({ uid }) {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute" focusable="false">
      <defs>
        {KINDS.map((kind) =>
          ["front", "back"].map((side) => (
            <clipPath key={`${kind}-${side}`} id={`${uid}-clip-${kind}-${side}`}>
              {silhouettePaths(artFor(kind, side)).map((d) => (
                <path key={d} d={d} />
              ))}
            </clipPath>
          ))
        )}
        <linearGradient id={`${uid}-volume`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="black" stopOpacity="0.34" />
          <stop offset="0.16" stopColor="black" stopOpacity="0.1" />
          <stop offset="0.42" stopColor="white" stopOpacity="0.07" />
          <stop offset="0.58" stopColor="white" stopOpacity="0.04" />
          <stop offset="0.84" stopColor="black" stopOpacity="0.12" />
          <stop offset="1" stopColor="black" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id={`${uid}-drape`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.16" />
          <stop offset="0.22" stopColor="white" stopOpacity="0" />
          <stop offset="0.75" stopColor="black" stopOpacity="0.04" />
          <stop offset="1" stopColor="black" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={`${uid}-sidevol`} gradientUnits="userSpaceOnUse" x1="80" x2="120" y1="0" y2="0">
          <stop offset="0" stopColor="white" stopOpacity="0.14" />
          <stop offset="0.28" stopColor="white" stopOpacity="0.04" />
          <stop offset="0.7" stopColor="black" stopOpacity="0.08" />
          <stop offset="0.95" stopColor="black" stopOpacity="0.3" />
          <stop offset="1" stopColor="black" stopOpacity="0.18" />
        </linearGradient>
        <filter id={`${uid}-cloth`} x="-12%" y="-4%" width="124%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.016 0.028" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {KINDS.map((kind) => (
          <React.Fragment key={`side-${kind}`}>
            <clipPath id={`${uid}-sb-${kind}`}>
              <path d={sideShapes(kind).body} />
            </clipPath>
            <clipPath id={`${uid}-ss-${kind}`}>
              <path d={sideShapes(kind).sleeve} />
            </clipPath>
          </React.Fragment>
        ))}
        <linearGradient id={`${uid}-wood`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#E2BD96" />
          <stop offset="0.25" stopColor="#C99B6D" />
          <stop offset="0.75" stopColor="#8B5A2B" />
          <stop offset="1" stopColor="#5C3A21" />
        </linearGradient>
        <linearGradient id={`${uid}-woodgrain`} gradientUnits="userSpaceOnUse" spreadMethod="repeat" x1="0" x2="11" y1="0" y2="0.6">
          <stop offset="0" stopColor="black" stopOpacity="0" />
          <stop offset="0.45" stopColor="black" stopOpacity="0.18" />
          <stop offset="0.6" stopColor="white" stopOpacity="0.1" />
          <stop offset="1" stopColor="black" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-chrome`} gradientUnits="userSpaceOnUse" x1="98.5" x2="101.7" y1="0" y2="0">
          <stop offset="0" stopColor="#cbd5e1" />
          <stop offset="0.35" stopColor="#ffffff" />
          <stop offset="0.78" stopColor="#475569" />
          <stop offset="1" stopColor="#94a3b8" />
        </linearGradient>
        <pattern id={`${uid}-rib`} width="2.6" height="8" patternUnits="userSpaceOnUse">
          <rect width="1.1" height="8" fill="black" fillOpacity="0.2" />
          <rect x="1.3" width="0.7" height="8" fill="white" fillOpacity="0.08" />
        </pattern>
        <pattern id={`${uid}-knit`} width="5" height="4" patternUnits="userSpaceOnUse">
          <path d="M0,0 L2.5,4 L5,0" fill="none" stroke="black" strokeOpacity="0.09" strokeWidth="0.7" />
        </pattern>
        <filter id={`${uid}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.55" />
          </feComponentTransfer>
        </filter>
        <filter id={`${uid}-soft`} x="-20%" y="-5%" width="140%" height="110%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
    </svg>
  );
}

const HOOK = "M100,36 L100,-0.4 C100,-3.4 102.2,-4.2 103.9,-2.8 C104.9,-2 105.4,-1.2 105.6,-0.2";
const HOOK_HI = "M99.5,30 L99.5,-0.2 C99.5,-2.4 101,-3.2 102.4,-2.6";
const BAR = "M38,57 Q70,38 100,36 Q130,38 162,57";
const BAR_HI = "M40,54.5 Q71,35.5 100,33.5 Q129,35.5 160,54.5";

export function Hook({ uid }) {
  return (
    <>
      <path d={HOOK} fill="none" stroke="black" strokeOpacity="0.28" strokeWidth="3.4" strokeLinecap="round" transform="translate(0.9 1.1)" />
      <path d={HOOK} fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="2.6" strokeLinecap="round" />
      <path d={HOOK_HI} fill="none" stroke="white" strokeOpacity="0.6" strokeWidth="0.6" strokeLinecap="round" />
      <ellipse cx="105.9" cy="0.6" rx="1.9" ry="0.9" fill="black" fillOpacity="0.4" />
      <rect x="96" y="27" width="8" height="9" rx="2" fill={`url(#${uid}-chrome)`} />
      <rect x="97.2" y="28.2" width="2" height="6.6" rx="1" fill="white" fillOpacity="0.5" />
    </>
  );
}

export function Hanger({ uid, side, kind, material }) {
  if (!kind) return null;
  const art = artFor(kind, side);
  const bar = material === "wood" ? `url(#${uid}-wood)` : "currentColor";
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="xMidYMin meet" className={`absolute inset-0 size-full overflow-visible ${material === "matte" ? "text-foreground/85" : ""}`}>
      {art?.hood && <path d={art.hood} fill="var(--garment-color)" />}
      {art?.hood && <path d={art.hood} fill="black" fillOpacity="0.22" />}
      {art?.under && <path d={art.under} fill="var(--garment-under)" />}
      {material !== "none" && (
        <>
          <path d={BAR} fill="none" stroke="black" strokeOpacity="0.25" strokeWidth="9.5" strokeLinecap="round" transform="translate(0.6 1.6)" />
          <path d={BAR} fill="none" stroke={bar} strokeWidth="8.5" strokeLinecap="round" />
          {material === "wood" && <path d={BAR} fill="none" stroke={`url(#${uid}-woodgrain)`} strokeWidth="8.5" strokeLinecap="round" />}
          <path d={BAR_HI} fill="none" stroke="white" strokeOpacity={material === "wood" ? 0.3 : 0.14} strokeWidth="1.1" strokeLinecap="round" />
          <Hook uid={uid} />
        </>
      )}
    </svg>
  );
}

export function SideHanger({ uid, material, hasImage }) {
  if (material === "none" || hasImage) return null;
  const bar = material === "wood" ? `url(#${uid}-wood)` : "currentColor";
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="xMidYMin meet" className={`absolute inset-0 size-full overflow-visible ${material === "matte" ? "text-foreground/85" : ""}`}>
      <path d="M97.8,35 L102.2,35 L104.5,50 L95.5,50 Z" fill={bar} />
      <path d="M98.6,36 L100,36 L100,49 L97.3,49 Z" fill="white" fillOpacity="0.22" />
      <Hook uid={uid} />
    </svg>
  );
}

export function Fabric({ uid, kind, side, color, trim }) {
  const art = artFor(kind, side);
  const clip = `url(#${uid}-clip-${kind}-${side})`;
  const knitted = kind === "knit";
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="xMidYMin meet" className="absolute inset-0 size-full overflow-visible">
      <path d={art.body} fill={color} />
      {art.sleeves.map((d) => (
        <path key={d} d={d} fill={color} />
      ))}
      <g clipPath={clip}>
        {knitted && <rect width={VB_W} height={VB_H} fill={`url(#${uid}-knit)`} />}
        {art.panels.map((panel) => (
          <path key={panel.d} d={panel.d} fill={mix(color, panel.t)} />
        ))}
        {art.folds.map((d) => (
          <path key={`${d}-sh`} d={d} stroke="black" strokeOpacity="0.18" strokeWidth="2" />
        ))}
        {art.folds.map((d) => (
          <path key={`${d}-hi`} d={d} stroke="white" strokeOpacity="0.1" strokeWidth="2" transform="translate(2.2 0)" />
        ))}
        {art.ribs.map((d) => (
          <path key={d} d={d} fill={`url(#${uid}-rib)`} />
        ))}
        <rect width={VB_W} height={VB_H} fill={`url(#${uid}-volume)`} />
        <rect width={VB_W} height={VB_H} fill={`url(#${uid}-drape)`} />
        {art.stitches.map((d) => (
          <path key={d} d={d} fill="none" stroke="currentColor" strokeOpacity="0.32" strokeWidth="0.8" strokeDasharray="1.4 1.2" />
        ))}
        {art.seams.map((d) => (
          <path key={d} d={d} fill="none" stroke="black" strokeOpacity="0.35" strokeWidth="1" />
        ))}
        {art.cords?.map((d) => (
          <path key={d} d={d} fill="none" stroke={trim} strokeWidth="2.2" strokeLinecap="round" />
        ))}
        {art.buttons?.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx + 0.6} cy={cy + 0.8} r="2.8" fill="black" fillOpacity="0.3" />
            <circle cx={cx} cy={cy} r="2.6" fill={trim} />
            <circle cx={cx} cy={cy} r="1.3" fill="none" stroke="black" strokeOpacity="0.45" strokeWidth="0.5" />
          </g>
        ))}
        <rect width={VB_W} height={VB_H} filter={`url(#${uid}-grain)`} opacity="0.35" style={{ mixBlendMode: "multiply" }} />
      </g>
    </svg>
  );
}

export function SideArt({ uid, kind, color, trim }) {
  const side = SIDE[kind];
  const { body, sleeve, hood, cuff } = sideShapes(kind);
  const hem = side.hem;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="xMidYMin meet" className="absolute inset-0 size-full overflow-visible">
      {hood && <path d={hood} fill={mix(color, -0.32)} />}
      <g clipPath={`url(#${uid}-sb-${kind})`}>
        <rect width={VB_W} height={VB_H} fill={mix(color, -0.22)} />
        <rect width={VB_W} height={VB_H} fill={`url(#${uid}-sidevol)`} />
        <path d={`M85,${hem - 22} L115,${hem - 22} L115,${hem} L85,${hem} Z`} fill={`url(#${uid}-rib)`} />
      </g>
      <g filter={`url(#${uid}-cloth)`}>
        <g clipPath={`url(#${uid}-ss-${kind})`}>
          <rect width={VB_W} height={VB_H} fill={color} />
          <g filter={`url(#${uid}-soft)`}>
            <path d={`M89,52 C88,72 87,${cuff - 14} 88,${cuff}`} stroke="black" strokeOpacity="0.38" strokeWidth="4.2" />
            <path d={`M109,58 C112,76 110,${cuff - 14} 109,${cuff}`} stroke="black" strokeOpacity="0.2" strokeWidth="2.6" />
            <path d={`M86,72 C94,80 104,86 115,${cuff - 10}`} stroke="black" strokeOpacity="0.1" strokeWidth="2.4" />
            <path d="M84,53 C92,49 108,49 116,53" stroke="black" strokeOpacity="0.24" strokeWidth="3.6" />
            <path d={`M81,${cuff - 2} C92,${cuff + 4} 108,${cuff + 5} 119,${cuff + 2}`} stroke="black" strokeOpacity="0.34" strokeWidth="3.2" />
            <path d={`M85,60 C84,80 85,${cuff - 20} 85,${cuff - 4}`} stroke="white" strokeOpacity="0.22" strokeWidth="1.4" />
            <ellipse cx="94" cy="47.5" rx="6" ry="2.4" fill="white" fillOpacity="0.22" stroke="none" />
          </g>
          <rect width={VB_W} height={VB_H} fill={`url(#${uid}-sidevol)`} />
          <rect width={VB_W} height={VB_H} fill={`url(#${uid}-drape)`} />
          <rect width={VB_W} height={VB_H} filter={`url(#${uid}-grain)`} opacity="0.16" style={{ mixBlendMode: "multiply" }} />
        </g>
        <path d={`M82,${cuff + 1} C92,${cuff + 6} 108,${cuff + 7} 118,${cuff + 4}`} fill="none" stroke={mix(color, 0.35)} strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="1.6 1.4" />
        <path d={`M86,${hem - 3} C92,${hem + 1} 109,${hem + 1} 115,${hem - 3}`} fill="none" stroke={mix(color, 0.35)} strokeOpacity="0.4" strokeWidth="0.6" strokeDasharray="1.6 1.4" />
      </g>
      <ellipse cx="100" cy="46" rx="10" ry="3.2" fill={trim} />
      <ellipse cx="100" cy="46" rx="10" ry="3.2" fill={`url(#${uid}-rib)`} />
      <ellipse cx="100" cy="46" rx="10" ry="3.2" fill="none" stroke="black" strokeOpacity="0.2" strokeWidth="0.6" />
    </svg>
  );
}
