"use client";

import { useEffect, useRef, useState } from "react";

const vertex = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(uv, 0., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform vec2 light;
uniform vec3 ink;

float pencil(float x, float width) {
  float edge = max(.001, fwidth(x) * .6);
  return 1. - smoothstep(width - edge, width + edge, abs(fract(x) - .5));
}

void main() {
  vec2 p = uv * 1.02;
  float r = length(p);
  vec3 normal = vec3(p, sqrt(max(0., 1. - dot(p,p))));
  float shade = 1. - smoothstep(-.65, .98, dot(normal, normalize(vec3(light, .48))));
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.00584))));
  float tooth = .035 * (grain - .5);
  // Bend each family of strokes around the surface of the sphere.
  float a = pencil(dot(normal, vec3(7., 12., 3.)) + tooth, .035 + .16 * shade);
  float b = pencil(dot(normal, vec3(12., -7., 5.)) + tooth, .09);
  float graphite = a * (.15 + shade) + b * smoothstep(.48, .95, shade);
  float rim = smoothstep(.965, .992, r);
  float alpha = max(rim, min(1., graphite)) * (.72 + .28 * grain) * (1. - smoothstep(.99, 1., r));
  color = vec4(ink, alpha);
}`;

// A small transparent plate under the 2D simulation. Redraw only on input or theme changes.
export function EngravedSphere({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const canvas = ref.current!;
    const plate = canvas.closest("a")!;
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, depth: false });
    if (!gl) return;
    const program = gl.createProgram();
    if (!program) return;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) continue;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const light = gl.getUniformLocation(program, "light");
    const ink = gl.getUniformLocation(program, "ink");
    let x = -.7, y = .8, frame = 0;
    const draw = () => {
      frame = 0;
      gl.uniform2f(light, x, y);
      gl.drawArrays(gl!.TRIANGLES, 0, 3);
      if (!gl.isContextLost() && !canvas.dataset.ready) canvas.dataset.ready = "true";
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const theme = () => {
      const [r, g, b] = (getComputedStyle(canvas).color.match(/\d+/g) ?? ["29", "28", "26"]).map(v => Number(v) / 255);
      gl.uniform3f(ink, r, g, b);
      schedule();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const box = plate.getBoundingClientRect();
      x = (event.clientX - box.left) / box.width * 2 - 1;
      y = 1 - (event.clientY - box.top) / box.height * 2;
      schedule();
    };
    const reset = () => { x = -.7; y = .8; schedule(); };
    const observer = new MutationObserver(theme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const lost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      delete canvas.dataset.ready;
    };
    const restore = () => setRevision(value => value + 1);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restore);
    theme();
    if (!paused) {
      plate.addEventListener("pointermove", move);
      plate.addEventListener("pointerleave", reset);
    }
    return () => {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restore);
      plate.removeEventListener("pointermove", move);
      plate.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(frame);
      gl.deleteProgram(program);
    };
  }, [paused, revision]);

  return (
    <div className="engraved-sphere" aria-hidden>
      <canvas ref={ref} width={256} height={256} />
      <span />
    </div>
  );
}
