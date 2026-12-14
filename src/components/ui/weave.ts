type Context = CanvasRenderingContext2D;
const {sin, cos, PI} = Math;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
function ease(t: number) {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
}

// Repeatable lengths and colours keep individual filaments continuous across frames.
const yarn = Array.from({length: 126}, (_, i) => {
  const random = Math.abs(sin(i * 781.38) * 915.15) % 1;
  return {
    position: (i + random) / 126,
    phase: i * 0.108 + random * .36,
    lag: random * .06,
    weight: .7 + random * 1.35,
    colour: ['#8f714b', '#f8e9c7', '#c59d67', '#fff6db', '#ab875d', '#f3d9ad'][i % 6],
  };
});

// The centre of the two embroidered borders on the baked twill.
function border(u: number, v: number) {
  const f = u + .112 * (v - .5) + .019 * sin(v * 5 + u * 8);
  return v - (.007 * sin(f * 31 + v * 3) + .013 * sin(f * 11 + 1)
    + .002 * sin(f * 54) + .0009 * sin(f * 94));
}

function needle(c: Context, length: number, time: number) {
  c.save();
  c.scale(length / 210, length / 210);
  const body = new Path2D('M-9 0 Q-9 -5 -2 -5 L39 -3.4 L153 -2 Q185 -1.5 201 0 Q185 1.5 153 2 L39 3.4 L-2 5 Q-9 5 -9 0Z');
  body.ellipse(6, 0, 9, 1.65, 0, 0, 2 * PI);
  const steel = c.createLinearGradient(0, -4, 0, 4);
  ['#433a2f','#997744','#fff4cd','#fffef8','#c4bba9','#675841','#3f3226','#af926a']
    .forEach((colour,i) => steel.addColorStop(i / 7, colour));
  c.fillStyle = steel;
  c.shadowColor = '#38220fc4';
  c.shadowOffsetY = 5;
  c.shadowBlur = 5;
  c.fill(body, 'evenodd');
  c.shadowColor = 'transparent';
  c.strokeStyle = '#4f321c';
  c.lineWidth = .65;
  c.stroke(body);
  const sheen = c.createLinearGradient(0, 0, 200, 0);
  const glint = .5 + .38 * sin(time * 13);
  sheen.addColorStop(glint - .11, '#fff0ce00');
  sheen.addColorStop(glint, '#ffffff');
  sheen.addColorStop(glint + .11, '#fff0ce00');
  c.fillStyle = sheen;
  c.fill(body, 'evenodd');
  c.beginPath();
  c.moveTo(4, 0);
  c.bezierCurveTo(-3, -1, -11, -9, -17, -5);
  c.strokeStyle = '#a16e30';
  c.lineWidth = 3;
  c.stroke();
  c.strokeStyle = '#ffe2a4';
  c.lineWidth = 1;
  c.stroke();
  c.restore();
}

// Each pass works in local coordinates from the outer selvedge towards the centre.
// Rotate the second pass so its working edge and needle move in the opposite direction.
function drawYarn(c: Context, w: number, h: number, time: number, reverse: boolean) {
  c.save();
  if (reverse) {
    c.translate(w, h);
    c.rotate(PI);
  }
  const t = time - (reverse ? .055 : 0);
  const tension = ease((t - .10) / .78);

  // Loose silk travels in bundles. Each bundle has a slightly different slack
  // and loses it as the needle advances, until only the tight warp is left.
  const depth = Math.min(w * .35, h * .47);
  for (const {position,phase,lag,weight,colour} of yarn) {
    const slack = 1 - ease((t - lag) / .84);
    const spread = (position - .5) * h;
    const root = h * (.055 + .445 * position);
    const start = root + slack * (spread * .38 + depth * .24 * sin(phase));
    const end = root + slack * (spread * .24 + depth * .37 * cos(phase));
    const arch = sin(t * 5.6 + phase + (reverse ? .8 : 0)) * depth;
    const twist = (cos(phase * .68 - t * 4) - .4) * depth;
    c.beginPath();
    c.moveTo(-6, start);
    c.bezierCurveTo(.29 * w, root + slack * (arch - spread * .52),
                    .65 * w, root + slack * (twist - spread * .56), w + 6, end);
    c.globalAlpha = .78 * (1 - tension * .65);
    c.strokeStyle = colour;
    c.lineWidth = weight;
    c.stroke();
  }
  c.restore();
}

function pass(c: Context, image: HTMLImageElement, w: number, h: number, time: number, reverse: boolean) {
  c.save();
  if (reverse) {
    c.translate(w, h);
    c.rotate(PI);
  }
  const t = time - (reverse ? .055 : 0);
  const x = w * (1.42 * ease((t + .13) / 1.11) - .26);
  const seam = (u: number) => h * (reverse ? 1 - border(1 - u, .845) : border(u, .155));
  const y = seam(x / w) + sin(t * 29) * 2;
  const reach = Math.min(215, Math.max(112, .164 * w));

  // Each pass trails off diagonally so the opposing threads interlock.
  // Vary the exposed length of each pick to avoid a continuous wipe edge.
  if (x > -.08 * w && image.complete && image.naturalWidth) {
    c.save();
    c.beginPath();
    c.moveTo(0, 0);
    const width = Math.min(w * .054, 76);
    const pitch = h > 920 ? 2 : 1.5;
    for (let row = 0; row < h; row += pitch) {
      const v = row / h;
      const d = Math.abs(v - .155);
      const lag = d * (.32 + d * 1.6) + .024 * sin(d * 21) + .012 * sin(d * 45);
      const fibre = sin(Math.floor(row / pitch) * 179.37 + cos(row * 15.74));
      const edge = Math.max(0, x - lag * w + width * (.74 * fibre + .25 * sin(row / 5)));
      c.lineTo(edge, row);
      c.lineTo(edge, row + pitch);
    }
    c.lineTo(0, h);
    c.clip();
    if (reverse) {
      c.translate(w, h);
      c.rotate(PI);
    }
    c.drawImage(image, 0, 0, w, h);
    c.restore();
  }

  // Draw a doubled filament which exits through the eye, with a small loose loop.
  if (x > -reach && x < w + reach) {
    c.beginPath();
    const length = Math.min(.52 * w, 445);
    const lift = (.53 + .29 * sin(15 * t)) * Math.min(.15 * h, .19 * w);
    c.moveTo(x - length, seam((x - length) / w));
    c.bezierCurveTo(x - length * .57, y + lift, x - length * .18, y - lift * .9, x - 15, y - 5);
    c.quadraticCurveTo(x - 5, y - 4, x + 5, y);
    const thread = c.createLinearGradient(x - length, 0, x, 0);
    thread.addColorStop(0, '#82551f00');
    thread.addColorStop(.4, '#946629b0');
    thread.addColorStop(1, '#865113');
    c.strokeStyle = thread;
    c.lineWidth = 3;
    c.stroke();
    c.lineWidth = 1.2;
    c.strokeStyle = '#ffe2a6';
    c.stroke();
    c.translate(x, y);
    c.rotate(Math.atan2(seam((x + reach * .6) / w) - y, reach) + .13 * sin(t * 22));
    needle(c, reach, t);
  }
  c.restore();
}

export function paintWeave(canvas: HTMLCanvasElement, image: HTMLImageElement, time: number) {
  const c = canvas.getContext('2d');
  if (!c) return;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const ratio = Math.min(window.devicePixelRatio, 2, Math.sqrt(1380000 / (w * h)));
  const width = Math.round(w * ratio), height = Math.round(h * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  c.setTransform(width / w, 0, 0, height / h, 0, 0);
  c.clearRect(0, 0, w, h);
  if (time < .83) {
    drawYarn(c, w, h, time, false);
    drawYarn(c, w, h, time, true);
  }
  pass(c, image, w, h, time, false);
  pass(c, image, w, h, time, true);
}
