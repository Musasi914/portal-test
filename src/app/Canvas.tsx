"use client";

import { useStore } from "@/store";
import {
  MeshPortalMaterial,
  OrbitControls,
  Point,
  Points,
  Text,
  useCursor,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Perf } from "r3f-perf";
import { useRef, useState } from "react";
import { Mesh, Vector3 } from "three";
import { easing } from "maath";

export default function CanvasComponent() {
  const debug = useStore((state) => state.debug);
  const firstPosition = new Vector3(0, 0, 10);
  return (
    <Canvas
      eventPrefix="client"
      eventSource={document.body}
      camera={{ position: firstPosition, fov: 75 }}
    >
      {debug && <Perf />}
      <color attach="background" args={["#d3d3d3"]} />
      <Rig position={firstPosition}>
        <Frame>
          <Particles />
        </Frame>
      </Rig>
    </Canvas>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const setIntro = useStore((state) => state.setIntro);

  const portalRef = useRef(null);
  const intro = useStore((state) => state.intro);
  useFrame((_, delta) => {
    if (portalRef.current) {
      easing.damp(portalRef.current, "blend", intro ? 1 : 0, 0.25, delta);
    }
  });
  return (
    <group>
      <Text position={[-2, 2, 6]}>Hello</Text>
      <Text position={[2, -2, 2]}>testtext test jtieoj jtieotosccc</Text>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          setIntro(true);
        }}
      >
        <planeGeometry args={[2, 4]} />
        <MeshPortalMaterial resolution={512} blur={0} ref={portalRef}>
          <color attach="background" args={["#585353"]} />
          {children}
        </MeshPortalMaterial>
      </mesh>
    </group>
  );
}

function Particles() {
  return (
    <Points
      limit={1000} // Optional: max amount of items (for calculating buffer size)
      range={1000} // Optional: draw-range
    >
      {Array.from({ length: 100 }).map((_, index) => (
        <Point
          key={index}
          position={[
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100,
            -Math.random() * 100,
          ]}
        />
      ))}
      <pointsMaterial vertexColors />
    </Points>
  );
}

function Rig({
  position,
  children,
}: {
  children: React.ReactNode;
  position: Vector3;
}) {
  const debug = useStore((state) => state.debug);
  const intro = useStore((state) => state.intro);
  useFrame(({ pointer, camera }, delta) => {
    if (intro) {
      position.set(0, 0, 0);
      camera.lookAt(0, 0, -15);
    }
    easing.damp3(
      camera.position,
      [position.x + pointer.x / 2, position.y + pointer.y / 2, position.z],
      0.6,
      delta
    );
  });
  return (
    <group>
      {debug && <OrbitControls />}
      {children}
    </group>
  );
}
