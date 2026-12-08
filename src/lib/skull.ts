/**
 * ASCII-Totenkopf: ein Schädel als Signed Distance Field, per Raymarching in Zeichen gerendert.
 * Reine Funktionen ohne DOM, damit sich ein Bild auch in Node prüfen lässt.
 */

/** Helligkeitsrampe von dunkel nach hell. */
const RAMP = " .,:;-=+*cxoO#%@"

type V3 = [number, number, number]

export interface SkullPose {
  /** Drehung um die Hochachse in Radiant (positiv = Blick nach rechts). */
  yaw: number
  /** Neigung in Radiant (positiv = Blick nach oben). */
  pitch: number
  /** Seitliche Neigung in Radiant. */
  roll: number
  /** Kieferöffnung 0–1. */
  jaw: number
  /** Leuchten der Augen 0–1. */
  glow: number
  /** Blickpunkt der Augen in Bildschirmkoordinaten −1…1. */
  look: [number, number]
}

export interface SkullFrame {
  /** Schädel als Text, Zeilen mit \n getrennt. */
  text: string
  /** Leuchtende Augen als eigene Ebene, sonst Leerzeichen. */
  eyes: string
}

// ── SDF-Bausteine ────────────────────────────────────────────────────────────

function ellipsoid(x: number, y: number, z: number, rx: number, ry: number, rz: number) {
  const k0 = Math.hypot(x / rx, y / ry, z / rz)
  const k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz))
  return k1 === 0 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1
}

function box(x: number, y: number, z: number, bx: number, by: number, bz: number) {
  const qx = Math.abs(x) - bx
  const qy = Math.abs(y) - by
  const qz = Math.abs(z) - bz
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0))
  return outside + Math.min(Math.max(qx, qy, qz), 0)
}

function smin(a: number, b: number, k: number) {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

function smax(a: number, b: number, k: number) {
  return -smin(-a, -b, k)
}

/**
 * Abstand zum Schädel. Koordinaten: x rechts, y oben, z zum Betrachter.
 * Der Schädel ist spiegelsymmetrisch, deshalb wird mit |x| gerechnet.
 */
function skullSdf(px: number, py: number, pz: number, jaw: number): number {
  const ax = Math.abs(px)

  // Hirnschale, hinten etwas breiter
  let d = ellipsoid(px, py - 0.28, pz + 0.08, 0.86 + 0.06 * Math.max(0, -pz), 0.82, 0.98)

  // Schläfen leicht eindellen
  d = smax(d, -ellipsoid(ax - 0.98, py + 0.02, pz - 0.18, 0.22, 0.32, 0.4), 0.18)

  // Oberkiefer und Gesichtsschädel
  const face = ellipsoid(px, py + 0.38, pz - 0.38, 0.56, 0.42, 0.5)
  d = smin(d, face, 0.28)

  // Jochbeine
  d = smin(d, ellipsoid(ax - 0.5, py + 0.2, pz - 0.38, 0.2, 0.15, 0.3), 0.14)

  // Augenbrauenwulst
  d = smin(d, ellipsoid(ax - 0.3, py - 0.17, pz - 0.74, 0.27, 0.09, 0.14), 0.12)

  // Augenhöhlen
  d = smax(d, -ellipsoid(ax - 0.3, py + 0.04, pz - 0.86, 0.23, 0.21, 0.3), 0.07)

  // Nasenöffnung: umgekehrtes Dreieck, unten breiter, angenähert mit gekipptem Kasten
  const ny = py + 0.36
  const nw = 0.035 + Math.max(0, -ny) * 0.35
  d = smax(d, -box(px, ny, pz - 0.82, nw, 0.15, 0.25), 0.04)

  // Oberkieferzähne als Leiste, mit Zahnlücken
  const teethTop = box(px, py + 0.72, pz - 0.6, 0.36, 0.1, 0.18)
  d = smin(d, teethTop, 0.03)

  // Unterkiefer, um ein Scharnier hinten gedreht
  const a = jaw * 0.38
  const hy = py + 0.5
  const hz = pz + 0.05
  const c = Math.cos(a)
  const s = Math.sin(a)
  const jy = c * hy - s * hz
  const jz = s * hy + c * hz
  let mand = ellipsoid(px, jy + 0.42, jz - 0.36, 0.5, 0.2, 0.46)
  mand = smax(mand, -ellipsoid(px, jy + 0.3, jz - 0.2, 0.42, 0.2, 0.42), 0.05)
  // Kinn
  mand = smin(mand, ellipsoid(px, jy + 0.5, jz - 0.72, 0.2, 0.12, 0.1), 0.1)
  // Unterkieferäste nach oben zum Gelenk
  mand = smin(mand, box(ax - 0.5, jy + 0.12, jz - 0.05, 0.05, 0.28, 0.12), 0.1)
  // Unterkieferzähne
  mand = smin(mand, box(px, jy + 0.29, jz - 0.62, 0.33, 0.08, 0.15), 0.03)
  d = Math.min(d, mand)

  // Zahnzwischenräume, nur vorne im Mundbereich
  if (py < -0.5 && py > -1.3 && pz > 0.45) {
    const period = 0.115
    const gx = px - period * Math.round(px / period)
    const gap = box(gx, 0, 0, 0.012, 2, 2)
    d = Math.max(d, -gap)
  }

  return d
}

/** Abdunkeln in Augenhöhlen, Nasenöffnung und Mundraum (1 = keine Abdunklung). */
function cavity(px: number, py: number, pz: number): number {
  const ax = Math.abs(px)
  let k = 1
  // Augenhöhle: je tiefer, desto dunkler
  if (ellipsoid(ax - 0.3, py + 0.04, pz - 0.86, 0.26, 0.24, 0.33) < 0) {
    k = Math.min(k, 1 - 0.95 * clamp01((0.86 - pz) / 0.14))
  }
  // Nasenöffnung
  const ny = py + 0.36
  if (Math.abs(ny) < 0.17 && ax < 0.06 + Math.max(0, -ny) * 0.35 && pz < 0.86) {
    k = Math.min(k, 1 - 0.9 * clamp01((0.86 - pz) / 0.12))
  }
  // Mundraum hinter den Zähnen
  if (py < -0.55 && pz < 0.5 && ax < 0.42) k = Math.min(k, 0.15)
  return k
}

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

// ── Rendern ──────────────────────────────────────────────────────────────────

function rotate(v: V3, m: number[]): V3 {
  return [
    m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
    m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
    m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
  ]
}

/** Inverse Rotation (Transponierte) aus Gier-, Nick- und Rollwinkel. */
function inverseRotation(yaw: number, pitch: number, roll: number): number[] {
  const cy = Math.cos(yaw), sy = Math.sin(yaw)
  const cp = Math.cos(pitch), sp = Math.sin(pitch)
  const cr = Math.cos(roll), sr = Math.sin(roll)
  // R = Rz(roll) · Ry(yaw) · Rx(-pitch)  (Nicken nach oben = Gesicht hebt sich)
  const ry = [cy, 0, sy, 0, 1, 0, -sy, 0, cy]
  const rx = [1, 0, 0, 0, cp, sp, 0, -sp, cp]
  const rz = [cr, -sr, 0, sr, cr, 0, 0, 0, 1]
  const mul = (a: number[], b: number[]) => {
    const o = new Array<number>(9)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]
    return o
  }
  const r = mul(rz, mul(ry, rx))
  return [r[0], r[3], r[6], r[1], r[4], r[7], r[2], r[5], r[8]]
}

const CAM_Z = 4.2
const FOV = 0.36
const BOUND_R = 1.55
const LIGHT: V3 = (() => {
  const l: V3 = [-0.55, 0.6, 0.75]
  const n = Math.hypot(...l)
  return [l[0] / n, l[1] / n, l[2] / n]
})()

/**
 * Rendert ein Bild.
 * @param cols Spalten
 * @param rows Zeilen
 * @param charAspect Breite ÷ Höhe einer Zeichenzelle (Monospace ≈ 0,55–0,6)
 */
export function renderSkull(cols: number, rows: number, charAspect: number, pose: SkullPose): SkullFrame {
  const inv = inverseRotation(pose.yaw, pose.pitch, pose.roll)
  const ro = rotate([0, -0.12, CAM_Z], inv)
  const jaw = pose.jaw
  const sdf = (x: number, y: number, z: number) => skullSdf(x, y, z, jaw)
  // Licht steht fest zur Kamera, nicht zum Schädel
  const light = rotate(LIGHT, inv)

  // Bildausschnitt: in schmalen Rastern weiter herauszoomen, damit der Schädel ganz hineinpasst
  const aspect = (cols * charAspect) / rows
  const zoomOut = Math.max(1, 1.2 / (aspect * CAM_Z * FOV))
  const fov = FOV * zoomOut

  // Augenmittelpunkte im Bild, um die Glut zu platzieren
  const fwd = transpose(inv)
  const eyeScreen = [-1, 1].map((side) => {
    const p = rotate([side * 0.3, -0.04, 0.72], fwd)
    const z = CAM_Z - p[2]
    return [p[0] / (z * fov), (p[1] + 0.12) / (z * fov)] as [number, number]
  })

  const lines: string[] = []
  const eyeLines: string[] = []
  const glow = pose.glow
  const glowR = 0.1 / zoomOut
  const lookX = (pose.look[0] * 0.05) / zoomOut
  const lookY = (pose.look[1] * 0.05) / zoomOut

  for (let j = 0; j < rows; j++) {
    let line = ""
    let eyeLine = ""
    const v = -((j + 0.5) / rows - 0.5) * 2
    for (let i = 0; i < cols; i++) {
      const u = ((i + 0.5) / cols - 0.5) * 2 * aspect
      const rd = rotate(norm([u * fov, v * fov, -1]), inv)

      // Glut in den Augenhöhlen
      let eyeChar = " "
      if (glow > 0.02) {
        for (const [ex, ey] of eyeScreen) {
          const dx = u - ex - lookX
          const dy = (v - ey - lookY) * 1.1
          const r = Math.hypot(dx, dy)
          const g = glow * Math.max(0, 1 - r / glowR)
          if (g > 0.08) eyeChar = g > 0.5 ? "@" : g > 0.22 ? "o" : "."
        }
      }

      // Hüllkugel treffen, sonst leer
      const b = ro[0] * rd[0] + ro[1] * rd[1] + ro[2] * rd[2]
      const cc = ro[0] * ro[0] + ro[1] * ro[1] + ro[2] * ro[2] - BOUND_R * BOUND_R
      const disc = b * b - cc
      let ch = " "
      if (disc > 0) {
        let t = Math.max(0, -b - Math.sqrt(disc))
        const tMax = -b + Math.sqrt(disc)
        let hit = false
        let x = 0, y = 0, z = 0
        for (let k = 0; k < 64 && t < tMax; k++) {
          x = ro[0] + rd[0] * t
          y = ro[1] + rd[1] * t
          z = ro[2] + rd[2] * t
          const d = sdf(x, y, z)
          if (d < 0.003) {
            hit = true
            break
          }
          t += d * 0.9
        }
        if (hit) {
          // Normale mit vier Abtastungen (Tetraeder)
          const e = 0.004
          const a1 = sdf(x + e, y - e, z - e)
          const a2 = sdf(x - e, y - e, z + e)
          const a3 = sdf(x - e, y + e, z - e)
          const a4 = sdf(x + e, y + e, z + e)
          const nx = a1 - a2 - a3 + a4
          const ny = -a1 - a2 + a3 + a4
          const nz = -a1 + a2 - a3 + a4
          const nl = Math.hypot(nx, ny, nz) || 1
          const n0 = nx / nl, n1 = ny / nl, n2 = nz / nl
          const diff = Math.max(0, n0 * light[0] + n1 * light[1] + n2 * light[2])
          // Umgebungsverdeckung: entlang der Normale prüfen
          let ao = 0
          for (let s = 1; s <= 3; s++) {
            const h = 0.07 * s
            ao += (h - sdf(x + n0 * h, y + n1 * h, z + n2 * h)) / s
          }
          ao = Math.max(0, Math.min(1, 1 - ao * 2.2))
          const rim = Math.pow(1 - Math.max(0, -(n0 * rd[0] + n1 * rd[1] + n2 * rd[2])), 3)
          const lum = Math.min(1, (0.06 + diff * 0.9) * ao * cavity(x, y, z) + rim * 0.2)
          const idx = Math.max(1, Math.min(RAMP.length - 1, Math.round(lum * (RAMP.length - 1))))
          ch = RAMP[idx]
        }
      }

      // Glut nur zeigen, wo die Höhle dunkel ist oder nichts liegt
      if (eyeChar !== " " && RAMP.indexOf(ch) <= 6) {
        line += " "
        eyeLine += eyeChar
      } else {
        line += ch
        eyeLine += " "
      }
    }
    lines.push(line)
    eyeLines.push(eyeLine)
  }

  return { text: lines.join("\n"), eyes: eyeLines.join("\n") }
}

function norm(v: V3): V3 {
  const l = Math.hypot(v[0], v[1], v[2])
  return [v[0] / l, v[1] / l, v[2] / l]
}

function transpose(m: number[]): number[] {
  return [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]
}
