import { Canvas } from '@react-three/fiber';
import { OrthographicCamera, OrbitControls } from '@react-three/drei';
import { useAppStore } from '../store';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VoxelBlock = ({ position, color, id }: { position: [number, number, number], color: string, id: string }) => {
  const removeVoxel = useAppStore((state) => state.removeVoxel);
  const addVoxel = useAppStore((state) => state.addVoxel);
  const tool = useAppStore((state) => state.tool);

  return (
    <mesh
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        if (tool === 'remove') {
          removeVoxel(id);
        } else if (tool === 'add') {
          // Calculate the face normal where the click happened to place the new voxel next to it
          const { face } = e;
          if (face) {
            const normal = face.normal.clone().round();
            addVoxel([
              position[0] + normal.x,
              position[1] + normal.y,
              position[2] + normal.z,
            ]);
          }
        }
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} />
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1, 1, 1)]} />
        <lineBasicMaterial color="black" />
      </lineSegments>
    </mesh>
  );
};

const Plane = () => {
  const addVoxel = useAppStore((state) => state.addVoxel);
  const gridSize = useAppStore((state) => state.gridSize);
  const tool = useAppStore((state) => state.tool);

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.5, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (tool === 'add') {
          const { point } = e;
          // Calculate grid position
          const x = Math.round(point.x);
          const z = Math.round(point.z);
          // Only add if within grid bounds roughly
          if (Math.abs(x) <= gridSize / 2 && Math.abs(z) <= gridSize / 2) {
             addVoxel([x, 0, z]);
          }
        }
      }}
      visible={false} // Invisible plane for raycasting
    >
      <planeGeometry args={[gridSize, gridSize]} />
      <meshBasicMaterial visible={false} />
    </mesh>
  );
};

const CameraController = () => {
  const view = useAppStore((state) => state.view);
  const controlsRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);

  useEffect(() => {
    if (!controlsRef.current || !cameraRef.current) return;
    
    const controls = controlsRef.current;
    const camera = cameraRef.current;

    const distance = 20;

    switch (view) {
      case 'iso':
        camera.position.set(distance, distance, distance);
        controls.target.set(0, 0, 0);
        break;
      case 'top': // Planta
        camera.position.set(0, distance, 0);
        controls.target.set(0, 0, 0);
        break;
      case 'front': // Alçat
        camera.position.set(0, 0, distance);
        controls.target.set(0, 0, 0);
        break;
      case 'right': // Perfil
        camera.position.set(distance, 0, 0);
        controls.target.set(0, 0, 0);
        break;
    }
    
    camera.lookAt(controls.target);
    camera.updateProjectionMatrix();
    controls.update();

  }, [view]);

  return (
    <>
      <OrthographicCamera
        ref={cameraRef}
        makeDefault
        zoom={30}
        position={[20, 20, 20]}
        near={-100}
        far={1000}
      />
      <OrbitControls
        ref={controlsRef}
        enableRotate={view === 'iso'}
        enablePan={true}
        enableZoom={true}
      />
    </>
  );
};

export default function Scene() {
  const voxels = useAppStore((state) => state.voxels);
  const gridSize = useAppStore((state) => state.gridSize);

  return (
    <div className="w-full h-full bg-slate-100 dark:bg-slate-900 cursor-crosshair">
      <Canvas>
        <CameraController />
        
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 20, 10]} intensity={0.8} />
        <directionalLight position={[-10, -20, -10]} intensity={0.3} />
        
        <Plane />
        <gridHelper 
          args={[gridSize, gridSize, '#888888', '#cccccc']} 
          position={[0.5, -0.5, 0.5]} 
        />
        
        {Object.values(voxels).map((voxel) => (
          <VoxelBlock
            key={voxel.id}
            id={voxel.id}
            position={voxel.position}
            color={voxel.color}
          />
        ))}
      </Canvas>
    </div>
  );
}
