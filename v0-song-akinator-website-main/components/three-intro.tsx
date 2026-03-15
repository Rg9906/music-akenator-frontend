'use client'

import { useEffect, useRef, useState } from 'react'

export function ThreeIntro() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [THREE, setTHREE] = useState<any>(null)

  useEffect(() => {
    // Dynamically import Three.js
    import('three').then((module) => {
      setTHREE(module)
    }).catch((err) => {
      console.error('Failed to load Three.js:', err)
    })
  }, [])

  useEffect(() => {
    if (!mountRef.current || !THREE) return

    try {
      // Scene setup
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setClearColor(0x1f1f2e, 1)
      mountRef.current.appendChild(renderer.domElement)

      camera.position.z = 5

      // Create particle system
      const particlesGeometry = new THREE.BufferGeometry()
      const particleCount = 200

      const posArray = new Float32Array(particleCount * 3)
      for (let i = 0; i < particleCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 10
        posArray[i + 1] = (Math.random() - 0.5) * 10
        posArray[i + 2] = (Math.random() - 0.5) * 10
      }

      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3))

      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0xa66bff,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.6
      })

      const particles = new THREE.Points(particlesGeometry, particlesMaterial)
      scene.add(particles)

      // Create rotating torus
      const torusGeometry = new THREE.TorusGeometry(2, 0.7, 16, 100)
      const torusMaterial = new THREE.MeshPhongMaterial({
        color: 0xad85ff,
        wireframe: true,
        emissive: 0x6b4aff
      })
      const torus = new THREE.Mesh(torusGeometry, torusMaterial)
      scene.add(torus)

      // Add lighting
      const light = new THREE.PointLight(0xa66bff, 1, 100)
      light.position.set(5, 5, 5)
      scene.add(light)

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
      scene.add(ambientLight)

      // Animation loop
      let animationId: number
      const animate = () => {
        animationId = requestAnimationFrame(animate)

        torus.rotation.x += 0.001
        torus.rotation.y += 0.002

        particles.rotation.x += 0.0001
        particles.rotation.y += 0.0002

        renderer.render(scene, camera)
      }

      animate()

      // Handle resize
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }

      window.addEventListener('resize', handleResize)

      // Cleanup
      return () => {
        window.removeEventListener('resize', handleResize)
        cancelAnimationFrame(animationId)
        renderer.dispose()
        if (mountRef.current && renderer.domElement.parentElement === mountRef.current) {
          mountRef.current.removeChild(renderer.domElement)
        }
      }
    } catch (error) {
      console.error('Three.js initialization error:', error)
    }
  }, [THREE])

  return (
    <div 
      ref={mountRef} 
      className="w-full h-screen bg-gradient-to-br from-primary/10 via-accent/5 to-background"
    >
      {!THREE && (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 mx-auto mb-4 animate-pulse" />
            <p className="text-foreground/60">Loading 3D visualization...</p>
          </div>
        </div>
      )}
    </div>
  )
}
