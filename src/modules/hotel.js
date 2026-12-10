import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

function createNumberTexture(number) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, 512, 512);
    
    ctx.beginPath();
    ctx.arc(256, 256, 220, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(20, 0, 0, 0.95)';
    ctx.fill();
    ctx.lineWidth = 15;
    ctx.strokeStyle = '#d4af37';
    ctx.stroke();

    ctx.font = 'bold 320px Georgia';
    ctx.fillStyle = '#d4af37';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(number.toString(), 256, 256);
    
    return new THREE.CanvasTexture(canvas);
}

function createDoorTexture(number) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#f4f4f4';
    ctx.fillRect(0, 0, 512, 1024);

    ctx.strokeStyle = '#d0d0d0';
    ctx.lineWidth = 10;
    ctx.strokeRect(50, 50, 412, 400);
    ctx.strokeRect(50, 500, 412, 474);

    const centerX = 256;
    const centerY = 450;
    
    ctx.beginPath();
    ctx.arc(centerX, centerY, 120, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(30, 0, 0, 0.95)';
    ctx.fill();
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#d4af37';
    ctx.stroke();

    ctx.font = 'bold 180px Georgia';
    ctx.fillStyle = '#d4af37';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(number.toString(), centerX, centerY + 10);
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

function createRomanticSignTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 2048; 
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = 'rgba(0, 0, 0, 0)'; 
    ctx.fillRect(0, 0, 2048, 1024);
    
    ctx.beginPath();
    ctx.moveTo(1024, 800);
    ctx.bezierCurveTo(1024, 800, 400, 400, 400, 200);
    ctx.bezierCurveTo(400, 0, 700, 0, 1024, 300);
    ctx.bezierCurveTo(1348, 0, 1648, 0, 1648, 200);
    ctx.bezierCurveTo(1648, 400, 1024, 800, 1024, 800);
    
    ctx.strokeStyle = '#ff1493'; 
    ctx.lineWidth = 25;
    ctx.shadowColor = '#ff1493';
    ctx.shadowBlur = 40;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 20, 147, 0.15)';
    ctx.fill();
    
    ctx.font = 'bold 50px Georgia';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.shadowColor = '#ff1493';
    ctx.shadowBlur = 20;
    
    const text = "Deysi mi amor, eres lo mas lindo que tengo y te quise intentar crear una cosa bonita pero salio esto que parece juego de terror";
    
    const words = text.split(' ');
    let line = '';
    let y = 250;
    const maxWidth = 900;
    
    for(let n = 0; n < words.length; n++) {
        let testLine = line + words[n] + ' ';
        let metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
            ctx.fillText(line, 1024, y);
            line = words[n] + ' ';
            y += 60;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, 1024, y);
    
    return new THREE.CanvasTexture(canvas);
}

// Función para crear una rosa realista
function createRealisticRose() {
    const roseGroup = new THREE.Group();
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x0a4a0a });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6), stemMat);
    stem.position.y = 0.3;
    roseGroup.add(stem);
    
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x1a5c1a });
    const leaf1 = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.1), leafMat);
    leaf1.position.set(0.1, 0.4, 0);
    leaf1.rotation.z = 0.5;
    roseGroup.add(leaf1);

    const petalMat = new THREE.MeshStandardMaterial({ color: 0xcc0000, roughness: 0.4 });
    for(let i = 0; i < 6; i++) {
        const petal = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), petalMat);
        petal.scale.set(1, 0.4, 1);
        const angle = (i / 6) * Math.PI * 2;
        petal.position.set(Math.cos(angle) * 0.1, 0.65, Math.sin(angle) * 0.1);
        petal.rotation.x = Math.PI / 4;
        petal.rotation.z = angle;
        roseGroup.add(petal);
    }
    for(let i = 0; i < 4; i++) {
        const petal = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), petalMat);
        petal.scale.set(1, 0.5, 1);
        const angle = (i / 4) * Math.PI * 2;
        petal.position.set(Math.cos(angle) * 0.05, 0.75, Math.sin(angle) * 0.05);
        petal.rotation.x = Math.PI / 3;
        roseGroup.add(petal);
    }
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshStandardMaterial({ color: 0x880000 }));
    center.position.y = 0.75;
    roseGroup.add(center);

    return roseGroup;
}

// Función para crear un corazón 3D
function createHeart3D() {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.5);
    shape.bezierCurveTo(0, 0.5, -0.5, 1, -1, 0.5);
    shape.bezierCurveTo(-1.5, 0, -0.5, -0.5, 0, -1);
    shape.bezierCurveTo(0.5, -0.5, 1.5, 0, 1, 0.5);
    shape.bezierCurveTo(0.5, 1, 0, 0.5, 0, 0.5);

    const extrudeSettings = { depth: 0.2, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 0.1, bevelThickness: 0.1 };
    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    
    // Material rojo brillante para los corazones
    const material = new THREE.MeshStandardMaterial({ 
        color: 0xff003c, 
        emissive: 0x550015, 
        metalness: 0.5, 
        roughness: 0.2 
    });
    
    const heart = new THREE.Mesh(geometry, material);
    // Escalar para que tengan el tamaño adecuado
    heart.scale.set(0.8, 0.8, 0.8);
    return heart;
}

export class Hotel {
    constructor(scene) {
        this.scene = scene;
        this.triggers = [];
        
        this.hallBounds = { minX: -10.2, maxX: 10.2, minZ: -48.5, maxZ: 48.5 };
        this.roomBounds = { minX: -4.5, maxX: 4.5, minZ: 195.5, maxZ: 204.5 };
        this.currentBounds = this.hallBounds;
        
        this.roomExitTrigger = null; 
        this.unlockedDay = 10; // Desbloqueado hasta el día 10
        this.giftTrigger = null; 
        this.currentRoom = 0; 

        this.luciferModel = null;
        this.luciferOriginalY = 0;
        this.time = 0;

        this.build();
    }

    build() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
        this.scene.add(ambientLight);
        const globalLight = new THREE.DirectionalLight(0xffddcc, 2.0);
        globalLight.position.set(0, 10, 0);
        this.scene.add(globalLight);
        for(let i = -2; i <= 2; i++) {
            const candleLight = new THREE.PointLight(0xffaa55, 100, 30);
            candleLight.position.set(0, 8, i * 20);
            this.scene.add(candleLight);
        }

        const floorMat = new THREE.MeshStandardMaterial({ color: 0xf0f0f0, roughness: 0.1, metalness: 0.2 });
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(22, 100), floorMat);
        floor.rotation.x = -Math.PI / 2;
        this.scene.add(floor);

        const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
        const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(22, 100), ceilingMat);
        ceiling.rotation.x = Math.PI / 2;
        ceiling.position.y = 10;
        this.scene.add(ceiling);

        const wallMat = new THREE.MeshStandardMaterial({ color: 0x5e1914, roughness: 0.5 });
        const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(1, 10, 100), wallMat);
        wallLeft.position.set(-11, 5, 0); this.scene.add(wallLeft);
        const wallRight = new THREE.Mesh(new THREE.BoxGeometry(1, 10, 100), wallMat);
        wallRight.position.set(11, 5, 0); this.scene.add(wallRight);
        const wallBack = new THREE.Mesh(new THREE.BoxGeometry(22, 10, 1), wallMat);
        wallBack.position.set(0, 5, -50); this.scene.add(wallBack);
        const wallFront = new THREE.Mesh(new THREE.BoxGeometry(22, 10, 1), wallMat);
        wallFront.position.set(0, 5, 50); this.scene.add(wallFront);

        const baseboardMat = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 0.9, roughness: 0.1 });
        const baseboardLeft = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 100), baseboardMat);
        baseboardLeft.position.set(-11, 0.25, 0); this.scene.add(baseboardLeft);
        const baseboardRight = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 100), baseboardMat);
        baseboardRight.position.set(11, 0.25, 0); this.scene.add(baseboardRight);

        const carpetMat = new THREE.MeshStandardMaterial({ 
            color: 0x8b0000, roughness: 0.9,
            polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
        });
        const carpet = new THREE.Mesh(new THREE.PlaneGeometry(4, 98), carpetMat);
        carpet.rotation.x = -Math.PI / 2;
        carpet.position.y = 0.01;
        this.scene.add(carpet);

        const columnMat = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 0.8, roughness: 0.2 });
        for(let i = -2; i <= 2; i++) {
            const colLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 10, 16), columnMat);
            colLeft.position.set(-9, 5, i * 20); this.scene.add(colLeft);
            const colRight = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 10, 16), columnMat);
            colRight.position.set(9, 5, i * 20); this.scene.add(colRight);
            const lampMat = new THREE.MeshStandardMaterial({ color: 0xffdd99, emissive: 0xffaa55 });
            const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 8), lampMat);
            lamp.position.set(0, 9.5, i * 20); this.scene.add(lamp);
        }

        // --- ROSAS EN EL PERÍMETRO DE LA ALFOMBRA ---
        // La alfombra mide 4 de ancho (X de -2 a 2). Colocamos rosas a los lados.
        for(let z = -48; z <= 48; z += 1.5) {
            // Lado izquierdo de la alfombra
            const roseLeft = createRealisticRose();
            roseLeft.position.set(-2.5 + (Math.random() - 0.5) * 0.5, 0, z);
            roseLeft.rotation.y = Math.random() * Math.PI * 2;
            roseLeft.scale.setScalar(0.8 + Math.random() * 0.4);
            this.scene.add(roseLeft);

            // Lado derecho de la alfombra
            const roseRight = createRealisticRose();
            roseRight.position.set(2.5 + (Math.random() - 0.5) * 0.5, 0, z);
            roseRight.rotation.y = Math.random() * Math.PI * 2;
            roseRight.scale.setScalar(0.8 + Math.random() * 0.4);
            this.scene.add(roseRight);
        }

        // --- CORAZONES EN LAS PAREDES ---
        // Los colocamos entre las puertas. Las puertas están cada 7.5 unidades.
        for(let i = 0; i < 11; i++) {
            const zPos = -40 + (i * 7.5) + 3.75; // Justo en medio de dos puertas

            // Corazón en la pared izquierda
            const heartLeft = createHeart3D();
            heartLeft.position.set(-10.4, 6, zPos); // En la pared
            heartLeft.rotation.y = Math.PI / 2; // Mirando hacia el pasillo
            this.scene.add(heartLeft);

            // Corazón en la pared derecha
            const heartRight = createHeart3D();
            heartRight.position.set(10.4, 6, zPos);
            heartRight.rotation.y = -Math.PI / 2;
            this.scene.add(heartRight);
        }

        // Jardín Romántico al fondo
        const heartMat = new THREE.MeshBasicMaterial({ map: createRomanticSignTexture(), transparent: true, depthWrite: false });
        const heartSign = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), heartMat); 
        heartSign.position.set(0, 5, -49.3); 
        this.scene.add(heartSign);

        const pinkLight = new THREE.PointLight(0xff1493, 200, 40);
        pinkLight.position.set(0, 5, -45);
        this.scene.add(pinkLight);

        // Rosas al fondo
        for(let i = 0; i < 50; i++) {
            const rose = createRealisticRose();
            rose.position.set((Math.random() - 0.5) * 20, 0, -40 - Math.random() * 9.5);
            rose.rotation.y = Math.random() * Math.PI * 2;
            rose.scale.setScalar(0.8 + Math.random() * 0.4);
            this.scene.add(rose);
        }

        const ivyGroup = new THREE.Group();
        const stemMat = new THREE.MeshStandardMaterial({ color: 0x0a4a0a, roughness: 0.9 });
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x1a5c1a, roughness: 0.7, side: THREE.DoubleSide });
        for(let i = 0; i < 15; i++) {
            const startX = (Math.random() > 0.5 ? 1 : -1) * (7 + Math.random() * 2);
            const startY = Math.random() * 4;
            const stemGeo = new THREE.CylinderGeometry(0.05, 0.08, 8, 8);
            const stem = new THREE.Mesh(stemGeo, stemMat);
            stem.position.set(startX, startY + 4, -49.6);
            ivyGroup.add(stem);
            for(let j = 0; j < 30; j++) {
                const leafGeo = new THREE.SphereGeometry(0.3, 8, 8);
                const leaf = new THREE.Mesh(leafGeo, leafMat);
                leaf.scale.set(1, 0.1, 0.6); 
                leaf.position.set(startX + (Math.random() - 0.5) * 2, startY + (j * 0.25), -49.4 + (Math.random() * 0.2));
                leaf.rotation.x = Math.random() * Math.PI;
                leaf.rotation.y = Math.random() * Math.PI;
                leaf.rotation.z = (Math.random() - 0.5) * 0.5;
                ivyGroup.add(leaf);
            }
        }
        this.scene.add(ivyGroup);

        // Lucifer
        const loader = new GLTFLoader();
        loader.load('/lucifer_morning_star.glb', (gltf) => {
            this.luciferModel = gltf.scene;
            this.luciferModel.position.set(0, 1.5, 20); 
            this.luciferModel.scale.set(0.6, 0.6, 0.6); 
            this.luciferModel.rotation.y = Math.PI; 
            this.luciferOriginalY = this.luciferModel.position.y;
            this.scene.add(this.luciferModel);
            const luciferLight = new THREE.PointLight(0xffffff, 50, 15);
            luciferLight.position.set(0, 2, 20);
            this.scene.add(luciferLight);
        }, undefined, (error) => { console.error('Error cargando el modelo:', error); });

        const receptionistTrigger = new THREE.Box3(new THREE.Vector3(-4, 0, 15), new THREE.Vector3(4, 10, 25));
        this.triggers.push({ box: receptionistTrigger, message: "Lucifer: 'Sígueme. Al final del pasillo está mi regalo para ti. Solo abre la puerta 1 por ahora.'", number: 0 });

        // Puertas
        const frameMaterial = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 0.9, roughness: 0.1 });
        const doorHandleMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000, metalness: 0.5, roughness: 0.3 });
        
        let roomNum = 1;
        this.doors = [];

        for (let i = 0; i < 12; i++) {
            const zPos = -40 + (i * 7.5); 

            const createDoor = (xPos, side) => {
                const frame = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6.5, 3.5), frameMaterial);
                frame.position.set(xPos + (side * 0.1), 3.25, zPos); this.scene.add(frame);
                
                const doorTexture = createDoorTexture(roomNum);
                const doorMat = new THREE.MeshStandardMaterial({ map: doorTexture, roughness: 0.4, metalness: 0.1 });
                
                const door = new THREE.Mesh(new THREE.BoxGeometry(0.2, 6, 3), doorMat);
                door.position.set(xPos, 3, zPos); this.scene.add(door);

                const handle = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), doorHandleMaterial);
                handle.position.set(xPos + (side * 0.1), 3, zPos + 1); this.scene.add(handle);

                this.doors.push({ mesh: door, number: roomNum });
                roomNum++;
            };

            createDoor(-10.3, -1);
            createDoor(10.3, 1);
        }

        // Habitación
        const roomGroup = new THREE.Group();
        roomGroup.position.set(0, 0, 200);

        const roomFloorMat = new THREE.MeshStandardMaterial({ color: 0x2a1105, roughness: 0.3, metalness: 0.1 });
        const roomFloor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), roomFloorMat);
        roomFloor.rotation.x = -Math.PI / 2; roomGroup.add(roomFloor);

        const roomWallMat = new THREE.MeshStandardMaterial({ color: 0x5e1914, roughness: 0.8 });
        const rWallBack = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 0.5), roomWallMat);
        rWallBack.position.set(0, 2, -5); roomGroup.add(rWallBack);
        const rWallFront = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 0.5), roomWallMat);
        rWallFront.position.set(0, 2, 5); roomGroup.add(rWallFront);
        const rWallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4, 10), roomWallMat);
        rWallLeft.position.set(-5, 2, 0); roomGroup.add(rWallLeft);
        const rWallRight = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4, 10), roomWallMat);
        rWallRight.position.set(5, 2, 0); roomGroup.add(rWallRight);

        const bedBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 4.2), new THREE.MeshStandardMaterial({ color: 0x2a1105 }));
        bedBase.position.set(-3, 0.25, -0.5); roomGroup.add(bedBase);
        const mattress = new THREE.Mesh(new THREE.BoxGeometry(3, 0.6, 4), new THREE.MeshStandardMaterial({ color: 0xffffff }));
        mattress.position.set(-3, 0.8, -0.5); roomGroup.add(mattress);

        // Caja de regalo
        const giftGroup = new THREE.Group();
        giftGroup.position.set(0, 0.6, 0);
        const giftBox = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), new THREE.MeshStandardMaterial({ color: 0x8b0000 }));
        giftGroup.add(giftBox);
        const ribbon1 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 0.2), new THREE.MeshStandardMaterial({ color: 0xd4af37 }));
        giftGroup.add(ribbon1);
        const ribbon2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 1.3), new THREE.MeshStandardMaterial({ color: 0xd4af37 }));
        giftGroup.add(ribbon2);
        roomGroup.add(giftGroup);

        this.giftTrigger = new THREE.Box3(new THREE.Vector3(-1, 0, 199), new THREE.Vector3(1, 2, 201));

        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#d4af37';
        ctx.fillRect(0, 0, 512, 512);
        ctx.font = 'bold 300px Georgia';
        ctx.fillStyle = '#5e1914';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('00', 256, 256);
        
        const roomNumTexture = new THREE.CanvasTexture(canvas);
        this.roomNumberText = new THREE.Mesh(
            new THREE.PlaneGeometry(2, 2),
            new THREE.MeshBasicMaterial({ map: roomNumTexture, transparent: true, depthWrite: false })
        );
        this.roomNumberText.position.set(0, 3.5, 4.6);
        this.roomNumberText.rotation.y = Math.PI;
        roomGroup.add(this.roomNumberText);

        const exitDoor = new THREE.Mesh(new THREE.BoxGeometry(2, 3, 0.2), new THREE.MeshStandardMaterial({ color: 0xffffff }));
        exitDoor.position.set(0, 1.5, 4.8); roomGroup.add(exitDoor);

        this.scene.add(roomGroup);
        this.roomExitTrigger = new THREE.Box3(new THREE.Vector3(-1.5, 0, 203.5), new THREE.Vector3(1.5, 4, 205));

        this.roomCanvasCtx = ctx;
        this.roomCanvasTexture = roomNumTexture;
    }

    animate(delta, playerPosition) {
        this.time += delta;
        if (this.luciferModel) {
            this.luciferModel.position.y = this.luciferOriginalY + Math.sin(this.time * 2) * 0.1;
            this.luciferModel.position.z = 20 + Math.sin(this.time * 0.4) * 10;
            this.luciferModel.rotation.z = Math.sin(this.time * 0.4) * 0.05;
            this.luciferModel.rotation.y = Math.PI;
        }
    }

    checkTriggers(playerPosition) {
        if (this.currentBounds === this.roomBounds) {
            if (this.roomExitTrigger.containsPoint(playerPosition)) return "EXIT_ROOM";
            if (this.giftTrigger && this.giftTrigger.containsPoint(playerPosition)) return "GIFT";
            return null; 
        }

        for (let trigger of this.triggers) {
            if (trigger.box.containsPoint(playerPosition)) return trigger.message; 
        }

        for (let door of this.doors) {
            const doorPos = door.mesh.position;
            if (Math.abs(playerPosition.x - doorPos.x) < 2 && Math.abs(playerPosition.z - doorPos.z) < 1.5) {
                if (door.number > this.unlockedDay) {
                    return `Puerta cerrada. El Día ${door.number} se desbloqueará pronto. (Día actual: ${this.unlockedDay})`;
                } else {
                    return `Habitación ${door.number}: Un misterio espera dentro.`;
                }
            }
        }
        return null;
    }

    unlockNextDay() {
        if (this.unlockedDay < 24) {
            this.unlockedDay++;
            this.doors.forEach(door => {
                if (door.number <= this.unlockedDay) {
                    door.mesh.material.color.setHex(0xffffff); 
                } else {
                    door.mesh.material.color.setHex(0x555555); 
                }
            });
            return this.unlockedDay;
        }
        return 24;
    }

    enterRoom(playerPosition, roomNumber) {
        this.currentRoom = roomNumber;
        if (this.roomCanvasCtx) {
            this.roomCanvasCtx.fillStyle = '#d4af37';
            this.roomCanvasCtx.fillRect(0, 0, 512, 512);
            this.roomCanvasCtx.font = 'bold 300px Georgia';
            this.roomCanvasCtx.fillStyle = '#5e1914';
            this.roomCanvasCtx.textAlign = 'center';
            this.roomCanvasCtx.textBaseline = 'middle';
            this.roomCanvasCtx.fillText(roomNumber.toString(), 256, 256);
            this.roomCanvasTexture.needsUpdate = true;
        }
        playerPosition.set(0, 1.6, 200); 
        this.currentBounds = this.roomBounds; 
    }

    exitRoom(playerPosition) {
        playerPosition.set(0, 1.6, 0); 
        this.currentBounds = this.hallBounds; 
    }
}