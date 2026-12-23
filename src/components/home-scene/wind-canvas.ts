/** Redraws the still render with moving air: the fronds and trees sway (strength comes from wind.webp),
 *  the lit rooms breathe, and a soft light follows the pointer. The picture underneath stays as the fallback. */

const vertex = `attribute vec2 p; varying vec2 uv;
void main(){ uv = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`;

const fragment = `precision highp float;
varying vec2 uv;
uniform sampler2D picture, wind;
uniform vec4 view;   // window onto the 2000x800 frame: x, y, width, height
uniform float t;
uniform vec3 pointer; // x, y in frame pixels, strength
void main(){
  vec2 P = view.xy + uv*view.zw;
  float w = texture2D(wind, P/vec2(2000.,800.)).r;
  float ph = P.x*.0021;
  float gust = .62 + .26*sin(t*.39-ph) + .2*sin(t*.63-ph*1.7+1.3);
  float sway = sin(t*1.05+P.x*.011) * 3.4 + sin(t*1.9+P.y*.035+P.x*.02) * 1.5 + sin(t*4.3+P.x*.13+P.y*.11) * .45;
  float bob = cos(t*1.3+P.x*.034) * 2.1 + sin(t*3.7+P.x*.09) * .4;
  vec3 c = texture2D(picture, uv + w*gust*vec2(sway,bob)/view.zw).rgb;
  float warm = smoothstep(.22,.75,c.r) * smoothstep(.0,.12,c.r-c.b);
  float room = floor((P.x-75.)/305.);
  float glow = .045*sin(t*.55+room*2.1) + .02*sin(t*1.3+room*4.7);
  glow += .5*exp(-pow((abs(P.x-1000.)-t*620.+150.)/170.,2.));           // one sweep of light on arrival
  glow += .42*pointer.z*exp(-dot(P-pointer.xy,P-pointer.xy)/26000.);
  gl_FragColor = vec4(c*(1.+warm*glow),1.);
}`;

/** The air is slow, so 30 pictures a second are enough, and 20 on a phone. */
const FRAME_MS = 1000 / 30;
const PHONE_FRAME_MS = 1000 / 20;
/** The browser hands out the frame a little after it is asked for. */
const FRAME_LEAD_MS = 8;
const MAX_PIXEL_RATIO = 1.5;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function texture(gl: WebGLRenderingContext, unit: number, image: HTMLImageElement) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [key, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  }
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
}

export type Wind = { setRunning: (running: boolean) => void; destroy: () => void };

export function startWind(canvas: HTMLCanvasElement, picture: HTMLImageElement, windMap: HTMLImageElement): Wind | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  const shaders = [compile(gl, gl.VERTEX_SHADER, vertex), compile(gl, gl.FRAGMENT_SHADER, fragment)];
  for (const shader of shaders) if (shader) gl.attachShader(program, shader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const [uTime, uPointer, uView] = [at("t"), at("pointer"), at("view")];
  gl.uniform1i(at("picture"), 0);
  gl.uniform1i(at("wind"), 1);
  texture(gl, 1, windMap);

  const scene = canvas.parentElement as HTMLElement;
  let view = { x: 0, y: 0, width: 2000, height: 800 };
  const loadPicture = () => {
    // phones get the cropped file, everyone else the full frame
    view = picture.naturalWidth < 1000 ? { x: 620, y: 30, width: 760, height: 730 } : { x: 0, y: 0, width: 2000, height: 800 };
    texture(gl, 0, picture);
    gl.uniform4f(uView, view.x, view.y, view.width, view.height);
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    canvas.width = Math.min(2000, Math.round(scene.clientWidth * ratio));
    canvas.height = Math.round((canvas.width * scene.clientHeight) / Math.max(1, scene.clientWidth));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  loadPicture();
  resize();

  const pause = matchMedia("(max-width: 767px)").matches ? PHONE_FRAME_MS : FRAME_MS;
  let request = 0;
  let timer = 0;
  let contextLost = false;
  let last = 0;
  let time = 0;
  const light = { x: 1000, y: 350, on: 0 };
  let target = { ...light };
  const draw = (now: number) => {
    // a timer between the frames: asking for every frame would wake the whole page each time the screen refreshes
    timer = window.setTimeout(() => {
      request = requestAnimationFrame(draw);
    }, pause - FRAME_LEAD_MS);
    time += Math.min(0.1, (now - last) / 1000);
    last = now;
    light.x += (target.x - light.x) * 0.09;
    light.y += (target.y - light.y) * 0.09;
    light.on += (target.on - light.on) * 0.06;
    gl.uniform1f(uTime, time);
    gl.uniform3f(uPointer, light.x, light.y, light.on);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (canvas.dataset.on !== "true") canvas.dataset.on = "true";
  };
  const setRunning = (running: boolean) => {
    cancelAnimationFrame(request);
    window.clearTimeout(timer);
    if (running && !contextLost) request = requestAnimationFrame(draw);
  };

  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const box = scene.getBoundingClientRect();
    target = {
      x: view.x + ((event.clientX - box.left) / box.width) * view.width,
      y: view.y + ((event.clientY - box.top) / box.height) * view.height,
      on: 1,
    };
  };
  const leave = () => {
    target = { ...target, on: 0 };
  };
  const lost = () => {
    contextLost = true;
    setRunning(false);
    canvas.dataset.on = "false";
  };
  const observer = new ResizeObserver(resize);
  observer.observe(scene);
  picture.addEventListener("load", loadPicture);
  scene.addEventListener("pointermove", move);
  scene.addEventListener("pointerleave", leave);
  canvas.addEventListener("webglcontextlost", lost);

  return {
    setRunning,
    destroy: () => {
      setRunning(false);
      observer.disconnect();
      picture.removeEventListener("load", loadPicture);
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("webglcontextlost", lost);
    },
  };
}
