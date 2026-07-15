"use client";

import { useEffect, useRef, useState } from "react";

/**
 * HeroOrb — self-contained raw WebGL2 iridescent orb (no Three.js).
 *
 * - Fullscreen-triangle single fragment shader (domain-warped fbm + IQ palette).
 * - Resize-aware (ResizeObserver); devicePixelRatio capped at 2.
 * - Pauses requestAnimationFrame when offscreen (IntersectionObserver) or when
 *   document.hidden.
 * - prefers-reduced-motion: renders a single static frame (no loop).
 * - No-WebGL2 / mobile fallback: a CSS radial-gradient poster is always painted
 *   behind the canvas, so first paint is never blocked on the shader.
 */

const VERT = `#version 300 es
in vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform float u_time;
uniform vec2  u_resolution;
uniform vec2  u_mouse;
uniform float u_reduced;
out vec4 fragColor;

vec2 hash2(vec2 p){
  p = vec2(dot(p, vec2(127.1,311.7)), dot(p, vec2(269.5,183.3)));
  return -1.0 + 2.0*fract(sin(p)*43758.5453123);
}
float noise(vec2 p){
  vec2 i=floor(p); vec2 f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  float a=dot(hash2(i+vec2(0.0,0.0)), f-vec2(0.0,0.0));
  float b=dot(hash2(i+vec2(1.0,0.0)), f-vec2(1.0,0.0));
  float c=dot(hash2(i+vec2(0.0,1.0)), f-vec2(0.0,1.0));
  float d=dot(hash2(i+vec2(1.0,1.0)), f-vec2(1.0,1.0));
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float fbm(vec2 p){
  float v=0.0; float a=0.5;
  mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){ v+=a*noise(p); p=m*p; a*=0.5; }
  return v;
}
vec3 palette(float t){
  t = clamp(t, 0.0, 1.0);
  vec3 c1 = vec3(0.02,0.05,0.20);   // deep navy
  vec3 c2 = vec3(0.09,0.20,0.55);   // brand cobalt
  vec3 c3 = vec3(0.28,0.48,0.90);   // accent blue
  vec3 c4 = vec3(0.66,0.84,1.00);   // cyan-white highlight
  vec3 vio = vec3(0.34,0.24,0.66);  // violet iridescence
  vec3 col = mix(c1, c2, smoothstep(0.0, 0.45, t));
  col = mix(col, c3, smoothstep(0.42, 0.78, t));
  col = mix(col, c4, smoothstep(0.80, 1.0, t));
  col = mix(col, vio, 0.16 * smoothstep(0.25,0.55,t) * (1.0 - smoothstep(0.55,0.85,t)));
  return col;
}
void main(){
  vec2 uv=(gl_FragCoord.xy*2.0 - u_resolution.xy)/min(u_resolution.x,u_resolution.y);
  vec2 m = u_mouse*0.10;
  float t = (u_reduced > 0.5 ? 4.2 : u_time*0.08);
  float ca=cos(t*0.6), sa=sin(t*0.6);
  vec2 ruv = mat2(ca,-sa,sa,ca)*uv;
  float rr=length(uv - m);
  vec2 q=vec2(fbm(ruv*1.6 + t), fbm(ruv*1.6 + vec2(5.2,1.3) - t));
  vec2 r=vec2(fbm(ruv*1.8 + 1.7*q + t*1.2 + vec2(1.7,9.2)),
              fbm(ruv*1.8 + 1.7*q + t*1.1 + vec2(8.3,2.8)));
  float f=fbm(ruv*1.7 + 2.2*r + t*0.5);
  float shade = f*0.7 + dot(r,r)*0.25;
  vec3 col = palette(shade + 0.15);
  col += vec3(0.62,0.80,1.0)*pow(clamp(f*0.5+0.5,0.0,1.0), 2.6)*0.7;
  col = mix(vec3(0.03,0.06,0.18), col, 0.94);
  float wob = 0.02*sin(t*3.0 + uv.y*6.0) + 0.02*fbm(ruv*2.0 + t);
  float R = 0.82 + wob;
  float mask = smoothstep(R, R-0.28, rr);
  float rim = smoothstep(R+0.02, R-0.06, rr) - smoothstep(R-0.06, R-0.22, rr);
  vec3 rimCol = vec3(0.55,0.75,1.0);
  col += rimCol * clamp(rim,0.0,1.0) * 1.4;
  float halo = smoothstep(R+0.5, R, rr) * 0.5 * (1.0-mask);
  vec3 outCol = col*mask + rimCol*halo*0.6;
  float alpha = clamp(mask + halo*0.8, 0.0, 1.0);
  outCol = pow(max(outCol,0.0), vec3(0.85));
  fragColor = vec4(outCol, alpha);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    // eslint-disable-next-line no-console
    console.warn("HeroOrb shader error:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export default function HeroOrb({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      setFailed(true);
      return;
    }

    // Non-null aliases (control-flow narrowing above does not reach closures).
    const cv = canvas;
    const glCtx = gl;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      setFailed(true);
      return;
    }
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFailed(true);
      return;
    }
    gl.useProgram(prog);

    // Fullscreen triangle
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uReduced = gl.getUniformLocation(prog, "u_reduced");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1f(uReduced, reduced ? 1 : 0);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      const rect = cv.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.ty = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    const dpr = () => Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      const w = Math.max(1, Math.floor(cv.clientWidth * dpr()));
      const h = Math.max(1, Math.floor(cv.clientHeight * dpr()));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      glCtx.viewport(0, 0, cv.width, cv.height);
      glCtx.uniform2f(uRes, cv.width, cv.height);
    }
    resize();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) drawOnce();
    });
    ro.observe(cv);

    let raf = 0;
    let running = false;
    let start = 0;

    function frame(now: number) {
      if (!start) start = now;
      const t = (now - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      glCtx.uniform1f(uTime, t);
      glCtx.uniform2f(uMouse, mouse.x, mouse.y);
      glCtx.drawArrays(glCtx.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    function drawOnce() {
      glCtx.uniform1f(uTime, 0);
      glCtx.uniform2f(uMouse, 0, 0);
      glCtx.drawArrays(glCtx.TRIANGLES, 0, 3);
    }
    function play() {
      if (running || reduced) return;
      running = true;
      start = 0;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    // Only animate while visible + tab focused
    let onScreen = true;
    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true;
        if (reduced) {
          if (onScreen) drawOnce();
          return;
        }
        if (onScreen && !document.hidden) play();
        else stop();
      },
      { threshold: 0.05 }
    );
    io.observe(cv);

    const onVis = () => {
      if (reduced) return;
      if (document.hidden || !onScreen) stop();
      else play();
    };
    document.addEventListener("visibilitychange", onVis);

    if (reduced) drawOnce();
    else play();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
      glCtx.deleteProgram(prog);
      glCtx.deleteShader(vs);
      glCtx.deleteShader(fs);
      glCtx.deleteBuffer(buf);
    };
  }, []);

  return (
    <div
      className={className}
      style={{ position: "relative", width: "100%", height: "100%" }}
      aria-hidden="true"
    >
      {/* Poster fallback — always painted, so first paint never waits on WebGL */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 38% 34%, #9db8ff 0%, #4f6fe0 22%, #2b47b5 44%, #1c357e 66%, #0c1a48 100%)",
          filter: "blur(2px)",
          boxShadow:
            "0 0 90px 10px rgba(73,137,192,0.45), inset 0 0 60px rgba(11,20,60,0.6)",
        }}
      />
      {!failed && (
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
          }}
        />
      )}
    </div>
  );
}
