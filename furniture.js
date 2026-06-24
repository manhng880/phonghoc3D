import * as THREE from 'three';

export function createFurniture(scene, bedFrameTexture, bedTexture, pillowTexture, wardrobeTexture, tableTexture, handleMat) {
    // --- CHIẾC GIƯỜNG NGỦ ĐÔI ---
    const bedFrameGeo = new THREE.BoxGeometry(2.6, 0.4, 2.2);
    const bedFrameMat = new THREE.MeshStandardMaterial({ map: bedFrameTexture, roughness: 0.8, color: 0xcccccc });
    const bedFrame = new THREE.Mesh(bedFrameGeo, bedFrameMat);
    bedFrame.position.set(-1.6, 0.25, -1.8);
    bedFrame.castShadow = true; bedFrame.receiveShadow = true;
    scene.add(bedFrame);

    const mattressGeo = new THREE.BoxGeometry(2.5, 0.2, 2.1);
    const mattressMat = new THREE.MeshStandardMaterial({ map: bedTexture, roughness: 0.9 });
    const mattress = new THREE.Mesh(mattressGeo, mattressMat);
    mattress.position.set(-1.6, 0.55, -1.8);
    mattress.castShadow = true;
    scene.add(mattress);

    const pillowGeo = new THREE.BoxGeometry(0.4, 0.08, 0.7);
    const pillowMat = new THREE.MeshStandardMaterial({ map: pillowTexture, roughness: 0.8 });
    const pillow1 = new THREE.Mesh(pillowGeo, pillowMat);
    pillow1.position.set(-2.6, 0.65, -2.3);
    scene.add(pillow1);
    const pillow2 = new THREE.Mesh(pillowGeo, pillowMat);
    pillow2.position.set(-2.6, 0.65, -1.3);
    scene.add(pillow2);

    // --- TỦ QUẦN ÁO ---
    const wardrobeGroup = new THREE.Group();
    const wardrobeMat = new THREE.MeshStandardMaterial({ map: wardrobeTexture, color: 0xffffff, roughness: 0.4 });

    const wardrobeBody = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.2, 1.8), wardrobeMat);
    wardrobeBody.position.y = 1.1;
    wardrobeBody.castShadow = true; wardrobeBody.receiveShadow = true;
    wardrobeGroup.add(wardrobeBody);

    const wardrobeBase = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.15, 1.74), wardrobeMat);
    wardrobeBase.position.y = 0.075;
    wardrobeBase.castShadow = true;
    wardrobeGroup.add(wardrobeBase);

    const doorWidth = 1.76 / 3;
    const doorGeo = new THREE.BoxGeometry(0.02, 2.15, doorWidth - 0.01);
    const doorZPositions = [-0.58, 0, 0.58];

    doorZPositions.forEach((zOffset, index) => {
        const door = new THREE.Mesh(doorGeo, wardrobeMat);
        door.position.set(-0.51, 1.12, zOffset);
        door.castShadow = true;
        wardrobeGroup.add(door);

        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.15, 0.015), handleMat);
        if (index === 0) handle.position.set(-0.53, 1.12, zOffset + 0.15);
        else if (index === 1) handle.position.set(-0.53, 1.12, zOffset - 0.15);
        else handle.position.set(-0.53, 1.12, zOffset - 0.15);
        wardrobeGroup.add(handle);
    });

    wardrobeGroup.position.set(2.4, 0.075, 2.0);
    scene.add(wardrobeGroup);

    // --- BÀN HỌC ---
    const tableMat = new THREE.MeshStandardMaterial({ map: tableTexture, roughness: 0.6 });
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.05, 0.9), tableMat);
    tableTop.position.set(0.6, 0.75, -2.4);
    tableTop.castShadow = true; tableTop.receiveShadow = true;
    scene.add(tableTop);

    const legGeo = new THREE.BoxGeometry(0.06, 0.75, 0.06);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
    const legOffsets = [
        [0.6 - 0.85, -2.4 + 0.4], [0.6 + 0.85, -2.4 + 0.4],
        [0.6 - 0.85, -2.4 - 0.4], [0.6 + 0.85, -2.4 - 0.4]
    ];
    legOffsets.forEach(offset => {
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(offset[0], 0.375, offset[1]);
        leg.castShadow = true;
        scene.add(leg);
    });

    // --- GHẾ LÀM VIỆC ---
    const chairMat = new THREE.MeshStandardMaterial({ color: 0x2980b9 });
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.4), chairMat);
    chairSeat.position.set(0.6, 0.45, -1.6);
    chairSeat.castShadow = true;
    scene.add(chairSeat);

    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.05), chairMat);
    chairBack.position.set(0.6, 0.65, -1.42);
    chairBack.castShadow = true;
    scene.add(chairBack);

    const chairLegOffsets = [
        [0.6 - 0.16, -1.6 + 0.16], [0.6 + 0.16, -1.6 + 0.16],
        [0.6 - 0.16, -1.6 - 0.16], [0.6 + 0.16, -1.6 - 0.16]
    ];
    chairLegOffsets.forEach(offset => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.04), legMat);
        leg.position.set(offset[0], 0.225, offset[1]);
        leg.castShadow = true;
        scene.add(leg);
    });

    // --- LAPTOP ĐẶT TRÊN BÀN (ĐÃ SỬA LỖI CHÌM ĐẾ) ---
    const laptop = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.024, 0.3),
        new THREE.MeshStandardMaterial({ color: 0x7f8c8d })
    );
    laptop.position.set(0.6, 0.787, -2.4); // <-- Đã đổi từ 0.762 lên 0.787 để không bị chìm
    scene.add(laptop);

    const screen = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.264, 0.02),
        new THREE.MeshStandardMaterial({ color: 0x333333 })
    );
    screen.position.set(0.6, 0.907, -2.54); // <-- Đã sửa lại để khớp hoàn hảo với thân máy
    scene.add(screen);
}
//Hàm tạo đèn huỳnh quang
export function createFluorescentLight(scene) {
    const lightGroup = new THREE.Group();

    // 1. MÁNG ĐÈN
    const baseGeo = new THREE.BoxGeometry(0.052, 0.156, 1.96);
    const baseMat = new THREE.MeshStandardMaterial({ 
        color: 0xdad7cb, 
        roughness: 0.6 
    });
    const lightBase = new THREE.Mesh(baseGeo, baseMat);
    lightGroup.add(lightBase);

    // 2. BÓNG ĐÈN TUÝP ĐÔI
    const tubeGeo = new THREE.CylinderGeometry(0.0208, 0.0208, 1.82, 16);
    tubeGeo.rotateX(Math.PI / 2);
    
    const tubeMat = new THREE.MeshBasicMaterial({ 
        color: 0xffffff 
    });

    const lightTube1 = new THREE.Mesh(tubeGeo, tubeMat);
    lightTube1.position.set(0.018, 0.0325, 0); 
    lightGroup.add(lightTube1);

    const lightTube2 = new THREE.Mesh(tubeGeo, tubeMat);
    lightTube2.position.set(0.018, -0.0325, 0); 
    lightGroup.add(lightTube2);

    lightGroup.position.set(-2.96, 2.4, -1.5);
    scene.add(lightGroup);

    // 3. ÁNH SÁNG HẤT TƯỜNG (PHƯƠNG ÁN 3 ĐIỂM SÁNG ỔN ĐỊNH)
    const lightZPositions = [-2.2, -1.5, -0.8];
    
    lightZPositions.forEach(zPos => {
        const subLight = new THREE.PointLight(0xffffff, 0.4, 4.5); 
        subLight.position.set(-2.35, 2.45, zPos); 
        
        // Thêm decay để vùng sáng dịu hơn ở rìa
        subLight.decay = 1.0;
        
        subLight.castShadow = (zPos === -1.5);
        if (subLight.castShadow) {
            subLight.shadow.mapSize.width = 2048;
            subLight.shadow.mapSize.height = 2048;
            subLight.shadow.bias = -0.003;
        }
        scene.add(subLight);
    });
}