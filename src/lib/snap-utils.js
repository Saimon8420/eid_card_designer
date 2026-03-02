export const SNAP_THRESHOLD = 8;

export function getObjectSnapPoints(obj) {
  const br = obj.getBoundingRect(false, true);
  return {
    left: br.left,
    right: br.left + br.width,
    centerX: br.left + br.width / 2,
    top: br.top,
    bottom: br.top + br.height,
    centerY: br.top + br.height / 2,
    width: br.width,
    height: br.height,
  };
}

export function getArtboardSnapTargets(artboard) {
  if (!artboard) return [];
  const abW = artboard.width * artboard.scaleX;
  const abH = artboard.height * artboard.scaleY;
  const left = artboard.left - abW / 2;
  const top = artboard.top - abH / 2;
  const right = left + abW;
  const bottom = top + abH;
  const centerX = artboard.left;
  const centerY = artboard.top;

  return [
    { type: "vertical", pos: left, label: "artboard-left" },
    { type: "vertical", pos: right, label: "artboard-right" },
    { type: "vertical", pos: centerX, label: "artboard-centerX" },
    { type: "horizontal", pos: top, label: "artboard-top" },
    { type: "horizontal", pos: bottom, label: "artboard-bottom" },
    { type: "horizontal", pos: centerY, label: "artboard-centerY" },
  ];
}

export function getObjectSnapTargets(canvas, movingObj) {
  if (!canvas) return [];
  const targets = [];
  canvas.getObjects().forEach((obj) => {
    if (obj === movingObj) return;
    if (obj.name && obj.name.startsWith("__artboard")) return;

    const sp = getObjectSnapPoints(obj);
    targets.push(
      { type: "vertical", pos: sp.left, label: "obj-left" },
      { type: "vertical", pos: sp.right, label: "obj-right" },
      { type: "vertical", pos: sp.centerX, label: "obj-centerX" },
      { type: "horizontal", pos: sp.top, label: "obj-top" },
      { type: "horizontal", pos: sp.bottom, label: "obj-bottom" },
      { type: "horizontal", pos: sp.centerY, label: "obj-centerY" },
    );
  });
  return targets;
}

export function calculateSnap(movingObj, canvas, artboard) {
  const mp = getObjectSnapPoints(movingObj);
  const allTargets = [
    ...getArtboardSnapTargets(artboard),
    ...getObjectSnapTargets(canvas, movingObj),
  ];

  let snapDx = 0;
  let snapDy = 0;
  const guides = [];
  let bestDx = Infinity;
  let bestDy = Infinity;

  const movingXPoints = [mp.left, mp.right, mp.centerX];
  const movingYPoints = [mp.top, mp.bottom, mp.centerY];

  allTargets.forEach((target) => {
    if (target.type === "vertical") {
      movingXPoints.forEach((mx) => {
        const dist = Math.abs(mx - target.pos);
        if (dist < SNAP_THRESHOLD && dist < bestDx) {
          bestDx = dist;
          snapDx = target.pos - mx;
          // Will set guide after
        }
      });
    } else {
      movingYPoints.forEach((my) => {
        const dist = Math.abs(my - target.pos);
        if (dist < SNAP_THRESHOLD && dist < bestDy) {
          bestDy = dist;
          snapDy = target.pos - my;
        }
      });
    }
  });

  // Collect matching guides after determining snap
  if (bestDx < Infinity) {
    allTargets.forEach((t) => {
      if (t.type === "vertical") {
        movingXPoints.forEach((mx) => {
          if (Math.abs(mx + snapDx - t.pos) < 1) {
            guides.push({ type: "vertical", pos: t.pos });
          }
        });
      }
    });
  }
  if (bestDy < Infinity) {
    allTargets.forEach((t) => {
      if (t.type === "horizontal") {
        movingYPoints.forEach((my) => {
          if (Math.abs(my + snapDy - t.pos) < 1) {
            guides.push({ type: "horizontal", pos: t.pos });
          }
        });
      }
    });
  }

  // Deduplicate guides
  const seen = new Set();
  const uniqueGuides = guides.filter((g) => {
    const key = `${g.type}-${Math.round(g.pos)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return { snapDx, snapDy, guides: uniqueGuides };
}

export function drawGuides(ctx, guides, canvas) {
  if (!ctx || !guides.length || !canvas) return;

  ctx.save();
  ctx.strokeStyle = "#f43f5e";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);

  const vpt = canvas.viewportTransform;
  const zoom = canvas.getZoom();

  guides.forEach((guide) => {
    ctx.beginPath();
    if (guide.type === "vertical") {
      const x = guide.pos * zoom + vpt[4];
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
    } else {
      const y = guide.pos * zoom + vpt[5];
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
    }
    ctx.stroke();
  });

  ctx.restore();
}
