import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function Nebula() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uA: { value: new THREE.Color("#7C3AED") },
      uB: { value: new THREE.Color("#00E5FF") },
      uC: { value: new THREE.Color("#A855F7") },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value += delta * 0.16;
    const m = mat.current.uniforms.uMouse.value as THREE.Vector2;
    m.lerp(new THREE.Vector2(state.pointer.x, state.pointer.y), 0.04);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uMouse;
          uniform vec3 uA;
          uniform vec3 uB;
          uniform vec3 uC;

          vec2 hash(vec2 p){
            p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
            return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
          }
          float noise(vec2 p){
            vec2 i = floor(p); vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(mix(dot(hash(i + vec2(0.0,0.0)), f - vec2(0.0,0.0)),
                           dot(hash(i + vec2(1.0,0.0)), f - vec2(1.0,0.0)), u.x),
                       mix(dot(hash(i + vec2(0.0,1.0)), f - vec2(0.0,1.0)),
                           dot(hash(i + vec2(1.0,1.0)), f - vec2(1.0,1.0)), u.x), u.y);
          }
          float fbm(vec2 p){
            float v = 0.0; float a = 0.5;
            for(int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.02; a *= 0.5; }
            return v;
          }

          void main(){
            vec2 uv = vUv;
            vec2 p = (uv - 0.5) * vec2(1.7, 1.0);
            p += uMouse * 0.06;

            float t = uTime;
            float n1 = fbm(p * 2.1 + vec2(t * 0.35, t * 0.18));
            float n2 = fbm(p * 3.4 - vec2(t * 0.22, t * 0.31) + n1);
            float aurora = smoothstep(0.05, 0.95, n1 * 0.7 + n2 * 0.5);

            vec3 col = mix(uA, uC, smoothstep(0.1, 0.9, n2));
            col = mix(col, uB, smoothstep(0.45, 1.0, n1) * 0.85);

            // vertical light rays
            float rays = 0.0;
            rays += smoothstep(0.985, 1.0, sin(p.x * 9.0 + t * 0.6 + n1 * 2.0) * 0.5 + 0.5);
            rays += smoothstep(0.99, 1.0, sin(p.x * 15.0 - t * 0.4) * 0.5 + 0.5);
            col += uB * rays * 0.35;

            float vig = smoothstep(1.15, 0.15, length((uv - 0.5) * vec2(1.5, 1.25)));
            float alpha = aurora * vig * 0.72 + rays * 0.2 * vig;

            gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
          }
        `}
      />
    </mesh>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.02;
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, state.pointer.x * 0.4, 0.03);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, state.pointer.y * 0.3, 0.03);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#9fe8ff"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Rings() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.z += delta * 0.06;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      1.05 + state.pointer.y * 0.16,
      0.04,
    );
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.2, 0.04);
  });

  return (
    <group ref={group} position={[0, -0.2, -1]}>
      {[2.6, 3.3, 4.1].map((r, i) => (
        <mesh key={r} rotation={[0, 0, i * 0.5]}>
          <torusGeometry args={[r, 0.006, 8, 220]} />
          <meshBasicMaterial
            color={i === 1 ? "#00E5FF" : "#A855F7"}
            transparent
            opacity={0.5 - i * 0.1}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

function Cubes() {
  const group = useRef<THREE.Group>(null);
  const cubes = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        pos: [
          (Math.random() - 0.5) * 11,
          (Math.random() - 0.5) * 6,
          -Math.random() * 3,
        ] as [number, number, number],
        scale: 0.12 + Math.random() * 0.22,
        speed: 0.15 + Math.random() * 0.35,
        seed: i,
      })),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      child.rotation.x += delta * cubes[i].speed * 0.5;
      child.rotation.y += delta * cubes[i].speed * 0.35;
      child.position.y = cubes[i].pos[1] + Math.sin(state.clock.elapsedTime * 0.35 + i) * 0.28;
    });
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, state.pointer.x * 0.6, 0.03);
  });

  return (
    <group ref={group}>
      {cubes.map((c) => (
        <mesh key={c.seed} position={c.pos} scale={c.scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial
            wireframe
            color={c.seed % 2 ? "#00E5FF" : "#A855F7"}
            transparent
            opacity={0.4}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas
      dpr={[1, mobile ? 1.3 : 1.8]}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Nebula />
      <Particles count={mobile ? 320 : 900} />
      <Rings />
      <Cubes />
    </Canvas>
  );
}