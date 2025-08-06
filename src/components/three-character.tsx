
"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function ThreeCharacter() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 7;
    camera.position.y = 1;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;
    currentMount.appendChild(renderer.domElement);
    
    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.03;
    controls.screenSpacePanning = false;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI / 3;
    controls.maxPolarAngle = Math.PI * 2 / 3;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.6;

    // Geometry - TorusKnot for a more intricate shape
    const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 200, 20);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 1.0,
      ior: 2.33,
      envMapIntensity: 2.5,
      transparent: true,
      opacity: 0.9,
     });
    const character = new THREE.Mesh(geometry, material);
    character.castShadow = true;
    character.receiveShadow = true;
    character.position.y = 1;
    scene.add(character);

    // Floor
    const floorGeometry = new THREE.PlaneGeometry(20, 20);
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0xeeeeee,
      metalness: 0,
      roughness: 0.8,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    floor.position.y = -2.5;
    scene.add(floor);


    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.5);
    directionalLight.position.set(10, 20, 15);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 4096;
    directionalLight.shadow.mapSize.height = 4096;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 60;
    directionalLight.shadow.bias = -0.0008;
    scene.add(directionalLight);

    const spotLight = new THREE.SpotLight(0x00d5ff, 50, 25, Math.PI * 0.1, 0.6);
    spotLight.position.set(-6, 6, 6);
    spotLight.castShadow = true;
    scene.add(spotLight);
    
    const spotLight2 = new THREE.SpotLight(0xff00ff, 50, 25, Math.PI * 0.1, 0.6);
    spotLight2.position.set(6, 6, -6);
    spotLight2.castShadow = true;
    scene.add(spotLight2);

    const pointLight = new THREE.PointLight(0xfff000, 10, 10);
    pointLight.position.set(0, -1, 3);
    scene.add(pointLight);

    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      
      character.rotation.y += 0.003;
      character.rotation.x += 0.0015;
      character.rotation.z -= 0.002;

      spotLight.position.x = Math.sin(elapsedTime * 0.6) * 6;
      spotLight.position.z = Math.cos(elapsedTime * 0.6) * 6;
      
      spotLight2.position.x = Math.sin(elapsedTime * -0.4) * 6;
      spotLight2.position.z = Math.cos(elapsedTime * -0.4) * 6;
      
      pointLight.position.x = Math.sin(elapsedTime * 0.2) * 4;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (currentMount) {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      controls.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full min-h-[300px] md:min-h-[400px] cursor-grab active:cursor-grabbing"></div>;
}
