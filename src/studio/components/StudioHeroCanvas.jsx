import { Component, Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, RoundedBox, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import dentalHeroImg from '../../templates/dental/clinic-fresh/assets/dental-hero.jpg'
import schoolImg from '../../assets/previews/school.jpg'
import dentalPremiumImg from '../../assets/previews/dental-premium.jpg'
import kindergartenImg from '../../assets/previews/kindergarten.jpg'

function StudioDevices({ isCompact, reducedMotion }) {
    const rigRef = useRef(null)
    const accentGeoRef = useRef(null)
    const ringRef = useRef(null)

    const [dentalTex, schoolTex, premiumTex, kidsTex] = useTexture([
        dentalHeroImg,
        schoolImg,
        dentalPremiumImg,
        kindergartenImg,
    ])

    useEffect(() => {
        for (const tex of [dentalTex, schoolTex, premiumTex, kidsTex]) {
            if (tex) {
                tex.colorSpace = THREE.SRGBColorSpace
                tex.anisotropy = 4
            }
        }
        return () => {
            for (const tex of [dentalTex, schoolTex, premiumTex, kidsTex]) {
                tex?.dispose?.()
            }
        }
    }, [dentalTex, schoolTex, premiumTex, kidsTex])

    useFrame((state, delta) => {
        if (reducedMotion || !rigRef.current) return
        const targetX = state.pointer.y * 0.14
        const targetY = state.pointer.x * 0.24 - 0.12
        rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetX, delta * 3.5)
        rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetY, delta * 3.5)

        if (accentGeoRef.current) {
            accentGeoRef.current.rotation.y += delta * 0.35
            accentGeoRef.current.rotation.x += delta * 0.2
        }
        if (ringRef.current) {
            ringRef.current.rotation.z += delta * 0.18
        }
    })

    const floatSpeed = reducedMotion ? 0 : 1.35

    return (
        <group ref={rigRef} position={[0, -0.1, 0]}>
            {/* 1. Central Desktop Monitor displaying BrightSmile Dental Clinic */}
            <Float speed={floatSpeed} rotationIntensity={0.14} floatIntensity={0.35}>
                <group position={[0, 0.35, -0.15]}>
                    <RoundedBox args={[3.55, 2.22, 0.14]} radius={0.08} smoothness={4}>
                        <meshStandardMaterial color="#12182b" metalness={0.68} roughness={0.28} />
                    </RoundedBox>
                    <mesh position={[0, 0, 0.075]}>
                        <planeGeometry args={[3.32, 2.0]} />
                        <meshBasicMaterial map={dentalTex} toneMapped={false} />
                    </mesh>
                    {/* Minimal monitor neck & base */}
                    <mesh position={[0, -1.28, -0.05]}>
                        <boxGeometry args={[0.26, 0.42, 0.12]} />
                        <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.25} />
                    </mesh>
                    <RoundedBox args={[1.1, 0.06, 0.48]} radius={0.03} position={[0, -1.48, 0.04]}>
                        <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.28} />
                    </RoundedBox>
                </group>
            </Float>

            {/* 2. Floating Mobile Phone displaying Kindergarten / Mobile Preview */}
            <Float speed={floatSpeed * 1.15} rotationIntensity={0.22} floatIntensity={0.45}>
                <group position={[isCompact ? 1.55 : 2.15, -0.35, 0.85]} rotation={[0.04, -0.36, -0.04]}>
                    <RoundedBox args={[0.92, 1.82, 0.09]} radius={0.1} smoothness={4}>
                        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.24} />
                    </RoundedBox>
                    <mesh position={[0, 0, 0.05]}>
                        <planeGeometry args={[0.8, 1.66]} />
                        <meshBasicMaterial map={kidsTex} toneMapped={false} />
                    </mesh>
                    <mesh position={[0, 0.81, 0.055]}>
                        <boxGeometry args={[0.26, 0.04, 0.01]} />
                        <meshBasicMaterial color="#0b0f19" />
                    </mesh>
                </group>
            </Float>

            {/* Desktop & Tablet only on non-compact screens to keep mobile lightweight */}
            {!isCompact && (
                <>
                    {/* 3. Floating Laptop displaying School Website */}
                    <Float speed={floatSpeed * 0.95} rotationIntensity={0.18} floatIntensity={0.4}>
                        <group position={[2.25, 0.72, -0.55]} rotation={[0.08, -0.45, 0]}>
                            {/* Laptop Lid */}
                            <group rotation={[-0.14, 0, 0]}>
                                <RoundedBox args={[2.25, 1.42, 0.07]} radius={0.05} smoothness={3}>
                                    <meshStandardMaterial color="#182036" metalness={0.72} roughness={0.28} />
                                </RoundedBox>
                                <mesh position={[0, 0, 0.04]}>
                                    <planeGeometry args={[2.08, 1.26]} />
                                    <meshBasicMaterial map={schoolTex} toneMapped={false} />
                                </mesh>
                            </group>
                            {/* Laptop Keyboard Deck */}
                            <RoundedBox
                                args={[2.28, 0.06, 1.42]}
                                radius={0.03}
                                position={[0, -0.74, 0.62]}
                                rotation={[0.14, 0, 0]}
                            >
                                <meshStandardMaterial color="#1e293b" metalness={0.68} roughness={0.32} />
                            </RoundedBox>
                        </group>
                    </Float>

                    {/* 4. Floating Tablet Mockup displaying Aurelia Dental Atelier */}
                    <Float speed={floatSpeed * 1.1} rotationIntensity={0.2} floatIntensity={0.4}>
                        <group position={[-2.25, -0.18, 0.62]} rotation={[0.06, 0.42, 0.04]}>
                            <RoundedBox args={[1.65, 1.22, 0.08]} radius={0.07} smoothness={4}>
                                <meshStandardMaterial color="#161f33" metalness={0.65} roughness={0.26} />
                            </RoundedBox>
                            <mesh position={[0, 0, 0.045]}>
                                <planeGeometry args={[1.5, 1.08]} />
                                <meshBasicMaterial map={premiumTex} toneMapped={false} />
                            </mesh>
                        </group>
                    </Float>

                    {/* 5. Floating Glass UI Interface Panels */}
                    <Float speed={floatSpeed * 1.25} rotationIntensity={0.12} floatIntensity={0.3}>
                        <group position={[-2.05, 1.25, -0.6]} rotation={[0.04, 0.25, -0.03]}>
                            <RoundedBox args={[1.28, 0.62, 0.04]} radius={0.05} smoothness={3}>
                                <meshStandardMaterial
                                    color="#14b8a6"
                                    transparent
                                    opacity={0.22}
                                    metalness={0.2}
                                    roughness={0.15}
                                />
                            </RoundedBox>
                        </group>
                    </Float>

                    <Float speed={floatSpeed * 1.2} rotationIntensity={0.12} floatIntensity={0.3}>
                        <group position={[0.45, -1.05, 1.05]} rotation={[-0.08, -0.12, 0]}>
                            <RoundedBox args={[1.45, 0.46, 0.04]} radius={0.05} smoothness={3}>
                                <meshStandardMaterial
                                    color="#8b5cf6"
                                    transparent
                                    opacity={0.24}
                                    metalness={0.2}
                                    roughness={0.15}
                                />
                            </RoundedBox>
                        </group>
                    </Float>
                </>
            )}

            {/* 6. Floating Geometric Studio Accents */}
            <Float speed={floatSpeed * 1.4} floatIntensity={0.5}>
                <mesh ref={accentGeoRef} position={[-1.4, 1.55, -1.25]}>
                    <octahedronGeometry args={[0.34, 0]} />
                    <meshStandardMaterial color="#14b8a6" wireframe />
                </mesh>
            </Float>

            <mesh ref={ringRef} position={[1.35, 1.75, -1.55]} rotation={[0.6, 0.3, 0]}>
                <torusGeometry args={[0.42, 0.025, 16, 48]} />
                <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.45} />
            </mesh>
        </group>
    )
}

export class WebGLErrorBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError() {
        return { hasError: true }
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback
        }
        return this.props.children
    }
}

export default function StudioHeroCanvas({ isCompact = false, reducedMotion = false }) {
    return (
        <Canvas
            dpr={isCompact ? [1, 1.5] : [1, 2]}
            camera={{ position: [0, 0.35, isCompact ? 6.1 : 6.4], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            style={{ width: '100%', height: '100%' }}
        >
            <ambientLight intensity={0.95} />
            <directionalLight position={[4, 6, 5]} intensity={1.35} color="#ffffff" />
            <pointLight position={[-4.5, 2.5, 3]} intensity={1.8} color="#14b8a6" />
            <pointLight position={[4.5, -1.5, 3]} intensity={1.6} color="#8b5cf6" />

            <Suspense fallback={null}>
                <StudioDevices isCompact={isCompact} reducedMotion={reducedMotion} />
                <ContactShadows
                    position={[0, -1.78, 0]}
                    opacity={0.45}
                    scale={11}
                    blur={2.4}
                    far={4}
                    color="#020617"
                />
            </Suspense>
        </Canvas>
    )
}
