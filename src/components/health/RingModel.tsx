import { Canvas, useLoader } from "@react-three/fiber";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";
import { OrbitControls, Stage, Center, Float } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

// مكون فرعي لتحميل الموديل وربطه بملف الألوان (MTL)
function Model({ scale }: { scale: number }) {
  // تأكد أن أسماء الملفات تطابق ما لديك في public/models
  const materials = useLoader(MTLLoader, "/models/obj.mtl");
  const obj = useLoader(OBJLoader, "/models/tinker.obj", (loader) => {
    materials.preload();
    loader.setMaterials(materials);
  });

  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material instanceof THREE.MeshStandardMaterial) {
        child.material.metalness = 0.8;
        child.material.roughness = 0.2;
      }
    }
  });

  return <primitive object={obj} scale={scale} />;
}

export function RingModel() {
  return (
    <div className="w-full h-[550px] glass-card overflow-hidden relative border border-white/5 bg-gradient-to-b from-black/60 via-black/20 to-transparent">
      <div className="absolute top-8 left-8 z-10 space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs uppercase tracking-[0.5em] text-primary font-bold font-mono">
            VITA_RING
          </span>
        </div>
        <div className="h-[1px] w-32 bg-gradient-to-r from-primary/50 to-transparent" />
      </div>

      <Canvas shadows camera={{ position: [0, 0, 8], fov: 35 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5} contactShadow={{ opacity: 0.6, blur: 3 }}>
            <Float 
              speed={1.2} 
              rotationIntensity={0.5} 
              floatIntensity={0.5}
            >
              <Center>
                <Model scale={0.8} />
              </Center>
            </Float>
          </Stage>
        </Suspense>

        <OrbitControls 
          enableZoom={true} 
          autoRotate 
          autoRotateSpeed={2.5} 
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
          makeDefault 
        />
      </Canvas>

      <div className="absolute bottom-8 right-8 text-right opacity-30 pointer-events-none font-mono">
      </div>
    </div>
  );
}