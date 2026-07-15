#version 300 es
// ─────────────────────────────────────────────────────────────
// Cognexa hero orb — iridescent, oily, metallic distorted sphere.
// Raw WebGL2 fragment shader. Domain-warped fbm + IQ cosine palette.
// Canonical source is mirrored inline in components/HeroOrb.tsx.
// ─────────────────────────────────────────────────────────────
precision highp float;

uniform float u_time;
uniform vec2  u_resolution;
uniform vec2  u_mouse;      // -1..1
uniform float u_reduced;    // 1.0 => static frame

out vec4 fragColor;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
  float b = dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

// Cool iridescent ramp — deep navy -> cobalt -> accent blue -> cyan-white,
// with a violet sheen woven through the mids (no warm hues).
vec3 palette(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c1 = vec3(0.02, 0.05, 0.20);
  vec3 c2 = vec3(0.09, 0.20, 0.55);
  vec3 c3 = vec3(0.28, 0.48, 0.90);
  vec3 c4 = vec3(0.66, 0.84, 1.00);
  vec3 vio = vec3(0.34, 0.24, 0.66);
  vec3 col = mix(c1, c2, smoothstep(0.0, 0.45, t));
  col = mix(col, c3, smoothstep(0.42, 0.78, t));
  col = mix(col, c4, smoothstep(0.80, 1.0, t));
  col = mix(col, vio, 0.16 * smoothstep(0.25, 0.55, t) * (1.0 - smoothstep(0.55, 0.85, t)));
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = u_mouse * 0.10;
  float t = (u_reduced > 0.5 ? 4.2 : u_time * 0.08);

  float ca = cos(t * 0.6);
  float sa = sin(t * 0.6);
  vec2 ruv = mat2(ca, -sa, sa, ca) * uv;

  float rr = length(uv - m);

  // Domain warp (3 layers)
  vec2 q = vec2(fbm(ruv * 1.6 + t), fbm(ruv * 1.6 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(
    fbm(ruv * 1.8 + 1.7 * q + t * 1.2 + vec2(1.7, 9.2)),
    fbm(ruv * 1.8 + 1.7 * q + t * 1.1 + vec2(8.3, 2.8))
  );
  float f = fbm(ruv * 1.7 + 2.2 * r + t * 0.5);

  float shade = f * 0.7 + dot(r, r) * 0.25;
  vec3 col = palette(shade + 0.15);
  col += vec3(0.6, 0.75, 1.0) * pow(clamp(f * 0.5 + 0.5, 0.0, 1.0), 3.0) * 0.5;
  col = mix(vec3(0.03, 0.05, 0.16), col, 0.9);

  // Silhouette with gentle wobble
  float wob = 0.02 * sin(t * 3.0 + uv.y * 6.0) + 0.02 * fbm(ruv * 2.0 + t);
  float R = 0.82 + wob;
  float mask = smoothstep(R, R - 0.28, rr);
  float rim = smoothstep(R + 0.02, R - 0.06, rr) - smoothstep(R - 0.06, R - 0.22, rr);

  vec3 rimCol = vec3(0.55, 0.75, 1.0);
  col += rimCol * clamp(rim, 0.0, 1.0) * 1.4;

  float halo = smoothstep(R + 0.5, R, rr) * 0.5 * (1.0 - mask);
  vec3 outCol = col * mask + rimCol * halo * 0.6;
  float alpha = clamp(mask + halo * 0.8, 0.0, 1.0);

  outCol = pow(max(outCol, 0.0), vec3(0.85));
  fragColor = vec4(outCol, alpha);
}
