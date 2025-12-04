import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Suspense } from 'react'
import DragIcon from './DragIcon'
import DropZone from './DropZone'

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial 
        color="#1a1a2e" 
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  )
}

function Lights() {
  return (
    <>
      <hemisphereLight 
        intensity={0.5} 
        groundColor="#1a1a2e" 
        color="#ffffff" 
      />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={1} 
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#00ff88" />
    </>
  )
}

function Grid() {
  return (
    <gridHelper 
      args={[20, 20, '#2a2a4e', '#2a2a4e']} 
      position={[0, -0.49, 0]} 
    />
  )
}

export default function QuizScene({ items, placedItems, dropZones = [], onDrop, onDrag }) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 8, 10], fov: 50 }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <Lights />
        <Floor />
        <Grid />
        
        {/* Dynamic Drop Zones from quiz package */}
        {dropZones.map((zone) => (
          <DropZone 
            key={zone.id}
            position={zone.position} 
            zone={zone.id} 
            label={zone.label} 
            color={zone.color}
          />
        ))}
        
        {/* Draggable Icons */}
        {items.map((item) => (
          <DragIcon
            key={item.id}
            item={item}
            isPlaced={placedItems.includes(item.id)}
            dropZones={dropZones}
            onDrop={onDrop}
            onDrag={onDrag}
          />
        ))}
        
        <OrbitControls 
          enablePan={false}
          enableZoom={true}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.5}
          minDistance={8}
          maxDistance={20}
        />
      </Suspense>
    </Canvas>
  )
}
