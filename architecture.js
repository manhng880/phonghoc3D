import * as THREE from 'three';

export function createArchitecture(scene, wallMat, tableTexture, floorTexture, wardrobeTexture) {
    // Vật liệu kim loại bạc ánh kim cao cấp cho tay nắm cửa giống ảnh mẫu
    const luxuryHandleMat = new THREE.MeshStandardMaterial({ 
        color: 0xdddddd, 
        metalness: 1.0, 
        roughness: 0.15 
    });

    // --- SÀN NHÀ ---
    const floorGeo = new THREE.BoxGeometry(6, 0.1, 6);
    const floorMat = new THREE.MeshStandardMaterial({ map: floorTexture, roughness: 0.8 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.receiveShadow = true;
    scene.add(floor);

    // --- TRẦN NHÀ ---
    const ceilingGeo = new THREE.BoxGeometry(6, 0.1, 6);
    const ceiling = new THREE.Mesh(ceilingGeo, wallMat);
    ceiling.position.y = 3.0;
    ceiling.receiveShadow = true;
    scene.add(ceiling);

    // --- TƯỜNG SAU (Sát Bàn Học, chứa Cửa Sổ) ---
    const wallBackLeft = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.0, 0.1), wallMat);
    wallBackLeft.position.set(-2.0, 1.5, -3.0);
    wallBackLeft.castShadow = true; wallBackLeft.receiveShadow = true;
    scene.add(wallBackLeft);

    const wallBackRight = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.0, 0.1), wallMat);
    wallBackRight.position.set(2.0, 1.5, -3.0);
    wallBackRight.castShadow = true; wallBackRight.receiveShadow = true;
    scene.add(wallBackRight);

    const wallBackBottom = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.8, 0.1), wallMat);
    wallBackBottom.position.set(0, 0.4, -3.0);
    wallBackBottom.castShadow = true; wallBackBottom.receiveShadow = true;
    scene.add(wallBackBottom);

    const wallBackTop = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.0, 0.1), wallMat);
    wallBackTop.position.set(0, 2.5, -3.0);
    wallBackTop.castShadow = true; wallBackTop.receiveShadow = true;
    scene.add(wallBackTop);

    // Khung gỗ & Kính cửa sổ
    const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 0.05), new THREE.MeshStandardMaterial({ color: 0x333333 }));
    windowFrame.position.set(0, 1.4, -3.0);
    scene.add(windowFrame);

    // --- FIX CỬA SỔ BỊ ĐEN: Dùng MeshBasicMaterial để kính luôn phát sáng như trời ban ngày ---
    const windowGlassMat = new THREE.MeshBasicMaterial({ 
        color: 0xcae5f2, 
        transparent: true, 
        opacity: 0.85
    });
    const windowGlass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.1, 0.02), windowGlassMat);
    windowGlass.position.set(0, 1.4, -2.98);
    scene.add(windowGlass);

    // --- TƯỜNG TRÁI (Đã căn lại kích thước hốc cửa sau khi thu hẹp cửa) ---
    const wallLeftBack = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.0, 4.5), wallMat);
    wallLeftBack.position.set(-3.0, 1.5, -0.75);
    wallLeftBack.castShadow = true; wallLeftBack.receiveShadow = true;
    scene.add(wallLeftBack);

    const wallLeftTop = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.8, 1.5), wallMat);
    wallLeftTop.position.set(-3.0, 2.6, 2.25);
    wallLeftTop.castShadow = true; wallLeftTop.receiveShadow = true;
    scene.add(wallLeftTop);

    // --- CỬA RA VÀO (Đã thu hẹp chiều rộng 1.35 lần -> Còn 1.45) ---
    const doorMat = new THREE.MeshStandardMaterial({
        map: wardrobeTexture,
        color: 0x6e4720, // Giữ tông màu nâu hạt dẻ ấm áp của bạn
        roughness: 0.5
    });

    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.2, 1.45), doorMat);
    doorFrame.position.set(-2.98, 1.1, 2.25); // Căn giữa chính xác vào hốc cửa trái mới
    doorFrame.castShadow = true;
    scene.add(doorFrame);

    // --- TAY NẮM CỬA XỊN XÒ (Đã tăng kích cỡ lên 50%) ---
    const doorHandleGroup = new THREE.Group();

    // 1. Tấm ốp dọc sát cửa (Backplate) - Tăng kích thước tỉ lệ
    const backplate = new THREE.Mesh(
        new THREE.BoxGeometry(0.01, 0.33, 0.06),
        luxuryHandleMat
    );
    doorHandleGroup.add(backplate);

    // 2. Chốt nối nhô ra từ tấm ốp
    const pinGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.03, 16);
    pinGeo.rotateZ(Math.PI / 2);
    const pin = new THREE.Mesh(pinGeo, luxuryHandleMat);
    pin.position.set(0.015, 0.045, 0); 
    doorHandleGroup.add(pin);

    // 3. Thanh gạt nằm ngang (Lever) giống ảnh mẫu - Dài và dày hơn 50%
    const leverGeo = new THREE.CylinderGeometry(0.012, 0.009, 0.165, 16);
    leverGeo.rotateX(Math.PI / 2);
    const lever = new THREE.Mesh(leverGeo, luxuryHandleMat);
    lever.position.set(0.03, 0.045, 0.068); // Đẩy tay gạt hướng ra lòng phòng hợp lý
    doorHandleGroup.add(lever);

    // Đặt vị trí cụm tay nắm cân đối trên cánh cửa ra vào mới
    doorHandleGroup.position.set(-2.95, 1.05, 1.65);
    scene.add(doorHandleGroup);

    // --- TƯỜNG TRƯỚC ---
    const wallFront = new THREE.Mesh(new THREE.BoxGeometry(6, 3.0, 0.1), wallMat);
    wallFront.position.set(0, 1.5, 3.0);
    wallFront.castShadow = true; wallFront.receiveShadow = true;
    scene.add(wallFront);

    // --- TƯỜNG PHẢI ---
    const wallRight = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.0, 6), wallMat);
    wallRight.position.set(3.0, 1.5, 0);
    wallRight.castShadow = true; wallRight.receiveShadow = true;
    scene.add(wallRight);
}