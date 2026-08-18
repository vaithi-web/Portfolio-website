import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function latLngToVec3(lat: number, lng: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function Globe() {
  const group = useRef<THREE.Group>(null);
  const R = 1.55;

  const dots = useMemo(() => {
    const count = 1400;
    const arr = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      arr[i * 3] = Math.cos(theta) * radius * R;
      arr[i * 3 + 1] = y * R;
      arr[i * 3 + 2] = Math.sin(theta) * radius * R;
    }
    return arr;
  }, []);

  const marker = useMemo(() => latLngToVec3(8.7139, 77.7567, R + 0.02), []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -0.15 + state.pointer.y * 0.2,
      0.04,
    );
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dots, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.022}
          color="#7fd9ff"
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <mesh>
        <sphereGeometry args={[R * 0.985, 48, 48]} />
        <meshBasicMaterial color="#0b0b16" transparent opacity={0.85} />
      </mesh>

      <mesh>
        <sphereGeometry args={[R * 1.06, 48, 48]} />
        <meshBasicMaterial
          color="#7C3AED"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.5, i * 0.9, 0]}>
          <torusGeometry args={[R * 1.28 + i * 0.12, 0.004, 8, 160]} />
          <meshBasicMaterial
            color={i === 1 ? "#A855F7" : "#00E5FF"}
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      <mesh position={marker}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#00E5FF" />
      </mesh>
      <mesh position={marker}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.25} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

export default function GlobeScene() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas
      dpr={[1, mobile ? 1.3 : 1.8]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: !mobile, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Globe />
    </Canvas>
  );
}