import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
varying vec2 v_uv;
void main() {
  v_uv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
precision mediump float;

uniform float u_time;
uniform vec3 u_mouse;
uniform vec2 u_resolution;
varying vec2 v_uv;

#define PI 3.14159265359
#define TAU 6.28318530718
#define SQRT3 1.7320508

float rand(vec2 n) {
  return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
}

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec2 mod289v2(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec3 permute(vec3 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

float snoise(vec2 v) {
  vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289v2(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;
  for (int i = 0; i < 6; i++) {
    value += amplitude * snoise(p * frequency);
    p *= 2.05;
    amplitude *= 0.5;
    frequency *= 2.0;
  }
  return value;
}

float warpDomain(vec2 p, float t) {
  vec2 q = vec2(
    fbm(p + vec2(0.0, 0.0) + t * 0.04),
    fbm(p + vec2(5.2, 1.3) + t * 0.03)
  );
  vec2 r = vec2(
    fbm(p + 3.0 * q + vec2(1.7, 9.2) + t * 0.05),
    fbm(p + 3.0 * q + vec2(8.3, 2.8) + t * 0.02)
  );
  return fbm(p + 2.5 * r);
}

float smoothstepEdge(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

void main() {
  vec2 uv = v_uv;
  uv.x *= u_resolution.x / u_resolution.y;
  
  if (u_mouse.x > 0.0) {
    vec2 mUV = u_mouse.xy / u_resolution;
    mUV.x *= u_resolution.x / u_resolution.y;
    float dist = length(uv - mUV);
    float influence = exp(-dist * dist * 8.0);
    uv += influence * 0.15;
  }
  
  float t = u_time * 0.2;
  vec2 p = uv * 3.0;
  
  float pattern = warpDomain(p, t);
  pattern = smoothstepEdge(-0.6, 0.8, pattern);
  
  vec3 col = mix(vec3(0.02, 0.02, 0.025), vec3(0.08, 0.08, 0.10), pattern);
  
  float vein = snoise(p * 1.5 + t * 0.06);
  float veinMask = smoothstepEdge(0.3, 0.7, vein);
  col = mix(col, vec3(0.1, 0.08, 0.06), veinMask * 0.3);
  
  float highlight = snoise(p * 0.8 - t * 0.04);
  float highlightMask = smoothstepEdge(0.5, 0.8, highlight);
  col += vec3(0.15, 0.15, 0.2) * highlightMask * 0.15;
  
  gl_FragColor = vec4(col, 1.0);
}
`;

function StonePlane() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const { size } = useThree();

  const uniforms = useMemo(() => ({
    u_time: { value: 0.0 },
    u_mouse: { value: new THREE.Vector3(0, 0, 0) },
    u_resolution: { value: new THREE.Vector2(size.width, size.height) },
  }), []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_mouse.value.set(mouse.x, window.innerHeight - mouse.y, 0);
    }
  }, [mouse]);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_resolution.value.set(size.width, size.height);
    }
  }, [size]);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function StoneVoid() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        orthographic
        camera={{ zoom: 1, position: [0, 0, 1] }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: false }}
      >
        <StonePlane />
      </Canvas>
    </div>
  );
}
