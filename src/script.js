import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'

/**
 * Base
 */
// (Optional) Debug UI can be added if needed

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()
const matcapTexture = textureLoader.load('/textures/matcaps/5.png')

/**
 * 3D Text
 */
const fontLoader = new FontLoader()
fontLoader.load(
    // Use an external URL to avoid copying font assets into this activity
    'https://unpkg.com/three@0.148.0/examples/fonts/helvetiker_regular.typeface.json',
    (font) =>
    {
        const textGeometry = new TextGeometry('Hey, Angelbert!', {
            font: font,
            size: 0.5,
            height: 0.2,
            curveSegments: 12,
            bevelEnabled: true,
            bevelThickness: 0.03,
            bevelSize: 0.02,
            bevelOffset: 0,
            bevelSegments: 5
        })

        // Center text
        textGeometry.center()

        // Material using blue gradient
        const textMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x0066ff,
            metalness: 0.2,
            roughness: 0.3
        })
        const text = new THREE.Mesh(textGeometry, textMaterial)
        scene.add(text)

        // Donuts around the text with blue variations (positioned away from text)
        const donutGeometry = new THREE.TorusGeometry(0.3, 0.2, 20, 45)
        
        // Create different blue shades for variety
        const blueShades = [
            0x0033cc, // Dark blue
            0x0066ff, // Medium blue
            0x3399ff, // Light blue
            0x66ccff, // Very light blue
            0x99ddff  // Pale blue
        ]

        for (let i = 0; i < 50; i++) {
            const donut = new THREE.Mesh(donutGeometry, new THREE.MeshStandardMaterial({
                color: blueShades[Math.floor(Math.random() * blueShades.length)],
                metalness: Math.random() * 0.3,
                roughness: 0.2 + Math.random() * 0.4
            }))
            // Position donuts away from the center where the text is
            donut.position.x = (Math.random() - 0.5) * 15 + (Math.random() > 0.5 ? 3 : -3)
            donut.position.y = (Math.random() - 0.5) * 15 + (Math.random() > 0.5 ? 3 : -3)
            donut.position.z = (Math.random() - 0.5) * 15 + (Math.random() > 0.5 ? 3 : -3)
            donut.rotation.x = Math.random() * Math.PI
            donut.rotation.y = Math.random() * Math.PI
            const scale = Math.random() * 0.8 + 0.2 // Smaller scale
            donut.scale.set(scale, scale, scale)
            scene.add(donut)
        }

    }
)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Lights (needed for MeshStandardMaterial)
 */
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
directionalLight.position.set(1, 1, 0)
scene.add(directionalLight)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()