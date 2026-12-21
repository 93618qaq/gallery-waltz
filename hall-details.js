// 展場用：套上作品頁「關門、關燈」狀態的材質（拱框用實拍照片、門框併合件用逐頂點原片顏色）
export async function attachLitDetails(THREE, root, base, anisotropy) {
  const door = await new THREE.TextureLoader().loadAsync(base + 'tex/door_front.jpg');
  door.flipY = false; door.colorSpace = THREE.SRGBColorSpace; door.anisotropy = anisotropy;
  const rim = new THREE.MeshBasicMaterial({ map: door, side: THREE.DoubleSide });
  const solid = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    vertexShader: 'attribute vec3 _cd; attribute float _cs; varying vec3 d; void main(){ d=_cd*_cs; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 d; void main(){ gl_FragColor=vec4(d,1.); }',
  });
  for (const node of root.children) {
    const material = ['door_rim', 'door_side'].includes(node.name) ? rim
      : ['solid', 'lappatch', 'seam', 'backing'].includes(node.name) ? solid : null;
    if (material) node.traverse(m => { if (m.isMesh) m.material = material; });
  }
}
