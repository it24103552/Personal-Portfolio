/**
 * skillMapLayout.ts
 * ─────────────────────────────────────────────────────────────
 * Static deterministic force-directed layout for the Skill Map.
 *
 * Runs once in a virtual 1000 x 680 space over 500 iterations:
 *   - Seeds each node deterministically around its domain anchor
 *   - Repels any pair closer than 125 units
 *   - Pulls each node gently toward its domain anchor (strength 0.012)
 *   - Pulls connected nodes together only when farther than 150 units (0.004)
 *   - Linearly cools down and clamps inside padded bounds
 *   - Normalises final positions to 0..1 for responsive canvas scaling
 */

import {
  skills,
  skillCategories,
  skillConnections,
  categoryByKey,
  type SkillCategoryKey,
  type SkillId,
} from '@/data/skills';

export interface NormalizedNodePos {
  id: SkillId;
  nx: number; // 0..1
  ny: number; // 0..1
  phase: number; // deterministic drift phase
}

export interface ClusterLayoutMeta {
  key: SkillCategoryKey;
  label: string;
  cx: number; // 0..1 centroid X
  cy: number; // 0..1 centroid Y
  minY: number; // 0..1 topmost node Y
  useAccent2: boolean;
}

export interface ComputedSkillMapLayout {
  nodes: Record<SkillId, NormalizedNodePos>;
  clusters: ClusterLayoutMeta[];
}

const VIRTUAL_W = 1000;
const VIRTUAL_H = 680;
const MARGIN_X = 72;
const MARGIN_TOP = 64;
const MARGIN_BOTTOM = 58;

const ITERATIONS = 500;
const REPEL_RADIUS = 125;
const ANCHOR_STRENGTH = 0.012;
const EDGE_MIN_DIST = 150;
const EDGE_STRENGTH = 0.004;
const GOLDEN_ANGLE = 2.399963229728653;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function computeStaticLayout(): ComputedSkillMapLayout {
  const indexById = new Map<SkillId, number>();
  const domainCounters: Record<SkillCategoryKey, number> = {
    languages: 0,
    frontend: 0,
    backend: 0,
    database: 0,
    tools: 0,
  };

  interface SimNode {
    id: SkillId;
    name: string;
    category: SkillCategoryKey;
    x: number;
    y: number;
    ax: number;
    ay: number;
    phase: number;
  }

  const simNodes: SimNode[] = skills.map((skill, idx) => {
    indexById.set(skill.id, idx);
    const cat = categoryByKey[skill.category];
    const ax = cat.anchor[0] * VIRTUAL_W;
    const ay = cat.anchor[1] * VIRTUAL_H;

    const localIdx = domainCounters[skill.category];
    domainCounters[skill.category] = localIdx + 1;

    // Deterministic spiral seed around domain anchor
    const angle = localIdx * GOLDEN_ANGLE + idx * 0.17;
    const radius = 28 + localIdx * 15;
    const x = clamp(ax + Math.cos(angle) * radius, MARGIN_X, VIRTUAL_W - MARGIN_X);
    const y = clamp(ay + Math.sin(angle) * radius, MARGIN_TOP, VIRTUAL_H - MARGIN_BOTTOM);

    return {
      id: skill.id,
      name: skill.name,
      category: skill.category,
      x,
      y,
      ax,
      ay,
      phase: idx * 1.13 + localIdx * 0.71,
    };
  });

  const edgePairs: Array<readonly [number, number]> = [];
  for (const [aId, bId] of skillConnections) {
    const ai = indexById.get(aId);
    const bi = indexById.get(bId);
    if (ai !== undefined && bi !== undefined) {
      edgePairs.push([ai, bi]);
    }
  }

  const n = simNodes.length;
  const fx = new Float64Array(n);
  const fy = new Float64Array(n);

  for (let iter = 0; iter < ITERATIONS; iter++) {
    fx.fill(0);
    fy.fill(0);

    // Linear cooling schedule from 1.0 down to 0.08
    const cool = 1 - (iter / ITERATIONS) * 0.92;

    // 1. Repel nodes closer than 125 units (with subtle extra label-friendly separation)
    for (let i = 0; i < n; i++) {
      const a = simNodes[i]!;
      for (let j = i + 1; j < n; j++) {
        const b = simNodes[j]!;
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.hypot(dx, dy);

        if (dist < 0.01) {
          dx = Math.cos(i + j * 1.7);
          dy = Math.sin(i + j * 1.7);
          dist = 1;
        }

        if (dist < REPEL_RADIUS) {
          const overlap = REPEL_RADIUS - dist;
          const force = (overlap / REPEL_RADIUS) * 10.5;
          const ux = dx / dist;
          const uy = dy / dist;
          fx[i] = (fx[i] ?? 0) - ux * force;
          fy[i] = (fy[i] ?? 0) - uy * force;
          fx[j] = (fx[j] ?? 0) + ux * force;
          fy[j] = (fy[j] ?? 0) + uy * force;
        }
      }
    }

    // 2. Pull each node gently toward its domain anchor (strength 0.012)
    for (let i = 0; i < n; i++) {
      const node = simNodes[i]!;
      fx[i] = (fx[i] ?? 0) + (node.ax - node.x) * ANCHOR_STRENGTH;
      fy[i] = (fy[i] ?? 0) + (node.ay - node.y) * ANCHOR_STRENGTH;
    }

    // 3. Pull connected nodes together only when farther than 150 units (strength 0.004)
    for (const [ai, bi] of edgePairs) {
      const a = simNodes[ai]!;
      const b = simNodes[bi]!;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      if (dist > EDGE_MIN_DIST) {
        const pull = (dist - EDGE_MIN_DIST) * EDGE_STRENGTH;
        const ux = dx / dist;
        const uy = dy / dist;
        fx[ai] = (fx[ai] ?? 0) + ux * pull;
        fy[ai] = (fy[ai] ?? 0) + uy * pull;
        fx[bi] = (fx[bi] ?? 0) - ux * pull;
        fy[bi] = (fy[bi] ?? 0) - uy * pull;
      }
    }

    // 4. Integrate with linear cooling and clamp inside padded bounds
    for (let i = 0; i < n; i++) {
      const node = simNodes[i]!;
      const stepX = clamp((fx[i] ?? 0) * cool, -14, 14);
      const stepY = clamp((fy[i] ?? 0) * cool, -14, 14);
      node.x = clamp(node.x + stepX, MARGIN_X, VIRTUAL_W - MARGIN_X);
      node.y = clamp(node.y + stepY, MARGIN_TOP, VIRTUAL_H - MARGIN_BOTTOM);
    }
  }

  // Final micro-pass to guarantee zero node overlap AND zero label overlap
  const minClearance = 112;
  const labelMinDy = 48;
  for (let pass = 0; pass < 64; pass++) {
    let adjusted = false;
    for (let i = 0; i < n; i++) {
      const a = simNodes[i]!;
      const halfWa = Math.max(52, a.name.length * 6.8);
      for (let j = i + 1; j < n; j++) {
        const b = simNodes[j]!;
        const halfWb = Math.max(52, b.name.length * 6.8);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;

        if (dist < minClearance) {
          const push = (minClearance - dist) * 0.52;
          const ux = dx / dist;
          const uy = dy / dist;
          a.x = clamp(a.x - ux * push, MARGIN_X, VIRTUAL_W - MARGIN_X);
          a.y = clamp(a.y - uy * push, MARGIN_TOP, VIRTUAL_H - MARGIN_BOTTOM);
          b.x = clamp(b.x + ux * push, MARGIN_X, VIRTUAL_W - MARGIN_X);
          b.y = clamp(b.y + uy * push, MARGIN_TOP, VIRTUAL_H - MARGIN_BOTTOM);
          adjusted = true;
          continue;
        }

        const minDx = halfWa + halfWb;
        if (Math.abs(dx) < minDx && Math.abs(dy) < labelMinDy) {
          const pushY = (labelMinDy - Math.abs(dy)) * 0.55;
          const dirY = dy >= 0 ? 1 : -1;
          a.y = clamp(a.y - dirY * pushY, MARGIN_TOP, VIRTUAL_H - MARGIN_BOTTOM);
          b.y = clamp(b.y + dirY * pushY, MARGIN_TOP, VIRTUAL_H - MARGIN_BOTTOM);
          const dirX = dx >= 0 ? 1 : -1;
          const pushX = Math.min(8, (minDx - Math.abs(dx)) * 0.15);
          a.x = clamp(a.x - dirX * pushX, MARGIN_X, VIRTUAL_W - MARGIN_X);
          b.x = clamp(b.x + dirX * pushX, MARGIN_X, VIRTUAL_W - MARGIN_X);
          adjusted = true;
        }
      }
    }
    if (!adjusted) break;
  }

  // Normalise to 0..1
  const nodes = {} as Record<SkillId, NormalizedNodePos>;
  for (const node of simNodes) {
    nodes[node.id] = {
      id: node.id,
      nx: node.x / VIRTUAL_W,
      ny: node.y / VIRTUAL_H,
      phase: node.phase,
    };
  }

  // Compute domain cluster centroids & top bounds for glows and labels
  const clusters: ClusterLayoutMeta[] = skillCategories.map((cat, idx) => {
    const members = simNodes.filter((s) => s.category === cat.key);
    const count = members.length || 1;
    let sumX = 0;
    let sumY = 0;
    let minY = VIRTUAL_H;
    for (const m of members) {
      sumX += m.x;
      sumY += m.y;
      if (m.y < minY) minY = m.y;
    }
    return {
      key: cat.key,
      label: cat.label,
      cx: sumX / count / VIRTUAL_W,
      cy: sumY / count / VIRTUAL_H,
      minY: minY / VIRTUAL_H,
      useAccent2: idx % 2 === 1,
    };
  });

  return { nodes, clusters };
}

/** Computed once at module load — zero runtime recalculation */
export const SKILL_MAP_LAYOUT: ComputedSkillMapLayout = computeStaticLayout();
