import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

export class Player {
    constructor(camera, domElement, scene, hotel) { // <-- Recibe el hotel
        this.camera = camera;
        this.scene = scene;
        this.hotel = hotel; // Guardamos la referencia al hotel
        this.controls = new PointerLockControls(camera, domElement);
        
        this.velocity = new THREE.Vector3();
        this.direction = new THREE.Vector3();
        this.moveForward = false; this.moveBackward = false;
        this.moveLeft = false; this.moveRight = false;
        
        this.speed = 30.0; 
        this.damping = 10.0;

        this.camera.position.set(0, 1.6, 0);
        this.setupEventListeners();
    }

    setupEventListeners() {
        const onKeyDown = (event) => {
            switch (event.code) {
                case 'ArrowUp': case 'KeyW': this.moveForward = true; break;
                case 'ArrowLeft': case 'KeyA': this.moveLeft = true; break;
                case 'ArrowDown': case 'KeyS': this.moveBackward = true; break;
                case 'ArrowRight': case 'KeyD': this.moveRight = true; break;
            }
        };
        const onKeyUp = (event) => {
            switch (event.code) {
                case 'ArrowUp': case 'KeyW': this.moveForward = false; break;
                case 'ArrowLeft': case 'KeyA': this.moveLeft = false; break;
                case 'ArrowDown': case 'KeyS': this.moveBackward = false; break;
                case 'ArrowRight': case 'KeyD': this.moveRight = false; break;
            }
        };
        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('keyup', onKeyUp);
    }

    update(delta) {
        if (this.controls.isLocked === true) {
            this.velocity.x -= this.velocity.x * this.damping * delta;
            this.velocity.z -= this.velocity.z * this.damping * delta;

            this.direction.z = Number(this.moveForward) - Number(this.moveBackward);
            this.direction.x = Number(this.moveRight) - Number(this.moveLeft);
            this.direction.normalize();

            if (this.moveForward || this.moveBackward) this.velocity.z -= this.direction.z * this.speed * delta;
            if (this.moveLeft || this.moveRight) this.velocity.x -= this.direction.x * this.speed * delta;

            this.controls.moveRight(-this.velocity.x * delta);
            this.controls.moveForward(-this.velocity.z * delta);

            const newPos = this.controls.getObject().position;
            const bounds = this.hotel.currentBounds; // <-- Usamos los límites actuales del hotel

            if (newPos.x < bounds.minX) newPos.x = bounds.minX;
            if (newPos.x > bounds.maxX) newPos.x = bounds.maxX;
            if (newPos.z < bounds.minZ) newPos.z = bounds.minZ;
            if (newPos.z > bounds.maxZ) newPos.z = bounds.maxZ;

            newPos.y = 1.6; 
        }
    }

    getObject() { return this.controls.getObject(); }
}