// Sân khấu 3D bằng three.js, vẽ vào cùng khung với phần 2D. Cách gọi: references/cach-lam/3d.md.
import * as T from 'three';

export async function make({ c, cv, W, H, U, K, at, cl, lp, smooth, seen3, time, free, glide }) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1);
  r.setSize(cv.width, cv.height, false);
  r.setClearColor(0, 0);
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFSoftShadowMap;
  r.toneMapping = T.ACESFilmicToneMapping;

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(30, W / H, .05, 500);
  const watched = [];
  const tex = new T.TextureLoader();
  const folder = (name) => '/f/do-3d/' + name + '/';
  const listing = async (name) => {
    const q = await fetch(folder(name) + 'nguon.json');
    if (!q.ok) throw Error(`chưa có đồ 3D "${name}". Tải bằng: node hh.mjs get <thư mục phim> ${name}`);
    return q.json();
  };

  const add = (name, object, { shadow = true } = {}) => {
    object.name = name;
    object.traverse((o) => { if (o.isMesh && shadow) o.castShadow = o.receiveShadow = true; });
    scene.add(object);
    watched.push(object);
    return object;
  };

  // ánh sáng chụp từ nơi có thật: cho phản chiếu và màu sáng tự nhiên
  const hdri = async (name, { power = 1, show = false, blur = .35, turn = 0 } = {}) => {
    const { HDRLoader } = await import('three/addons/loaders/HDRLoader.js');
    const { files } = await listing(name);
    const map = await new HDRLoader().loadAsync(folder(name) + files.hdri);
    map.mapping = T.EquirectangularReflectionMapping;
    scene.environment = map;
    scene.environmentIntensity = power;
    scene.environmentRotation.y = turn;
    if (show) {
      scene.background = map;
      scene.backgroundBlurriness = blur;
      scene.backgroundIntensity = power;
      scene.backgroundRotation.y = turn;
    }
    return map;
  };

  // vật liệu chụp từ bề mặt thật; repeat là số lần lặp theo hai chiều
  const mat = async (name, { repeat = [1, 1], bump = 1, ...rest } = {}) => {
    const { files } = await listing(name);
    const load = async (file, colour) => {
      const m = await tex.loadAsync(folder(name) + file);
      m.wrapS = m.wrapT = T.RepeatWrapping;
      m.repeat.set(...repeat);
      m.anisotropy = 8;
      m.colorSpace = colour ? T.SRGBColorSpace : T.NoColorSpace;
      return m;
    };
    const o = { roughness: 1, metalness: 0, map: await load(files.diff, true) };
    if (files.nor) { o.normalMap = await load(files.nor); o.normalScale = new T.Vector2(bump, bump); }
    if (files.arm) { const m = await load(files.arm); o.aoMap = o.roughnessMap = o.metalnessMap = m; o.metalness = 1; }
    if (files.rough) o.roughnessMap = await load(files.rough);
    return new T.MeshPhysicalMaterial({ ...o, ...rest });
  };

  // mô hình có sẵn; high, wide: chiều cao hoặc bề ngang mong muốn, đặt chân mô hình ở y=0 và tâm ở x=z=0
  const model = async (name, { high = 0, wide = 0 } = {}) => {
    const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
    const { files } = await listing(name);
    const object = (await new GLTFLoader().loadAsync(folder(name) + files.gltf)).scene;
    const box = new T.Box3().setFromObject(object), size = box.getSize(new T.Vector3());
    const group = new T.Group();
    object.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
    group.add(object);
    if (high || wide) group.scale.setScalar(high ? high / size.y : wide / Math.max(size.x, size.z));
    group.userData.size = size.toArray();
    return group;
  };

  // nguồn sáng chính có bóng mềm; area: nửa bề rộng vùng có bóng
  const sun = ({ from = [-5, 8, 6], col = '#fff1dc', power = 3, area = 6, soft = 5 } = {}) => {
    const l = new T.DirectionalLight(col, power);
    l.position.set(...from);
    l.castShadow = true;
    l.shadow.mapSize.set(2048, 2048);
    Object.assign(l.shadow.camera, { left: -area, right: area, top: area, bottom: -area, far: 60 });
    l.shadow.normalBias = .02;
    l.shadow.bias = -.0004;
    l.shadow.radius = soft;
    scene.add(l);
    return l;
  };

  const roundBox = async (w, h, d, material, radius = .04) => {
    const { RoundedBoxGeometry } = await import('three/addons/geometries/RoundedBoxGeometry.js');
    return new T.Mesh(new RoundedBoxGeometry(w, h, d, 5, radius), material);
  };
  const clear = (o = {}) => new T.MeshPhysicalMaterial({ transmission: 1, roughness: .05, thickness: .5, ior: 1.45, ...o });
  const glass = (o) => clear({ ior: 1.5, ...o });
  const water = (o) => clear({ ior: 1.33, attenuationColor: new T.Color('#4fb4d8'), attenuationDistance: 3, ...o });
  const ice = (o) => clear({ ior: 1.31, roughness: .16, thickness: .9, attenuationColor: new T.Color('#bfe6f5'), attenuationDistance: 2.5, ...o });

  // máy quay: [[mốc, góc ngang°, góc cao°, khoảng cách, [x,y,z] nhìn vào, góc mở=30], ...]
  // flow: lướt liền qua các mốc, không dừng ở từng mốc và vẫn đang chạy ở hai đầu, nên cắt cảnh không bị khựng
  const look = (keys, { flow = false, still = false } = {}) => {
    const k = keys.map((q) => [at(q[0]), ...q.slice(1)]), t = time();
    let i = 0;
    while (i < k.length - 2 && t > k[i + 1][0]) i++;
    const a = k[i], b = k[Math.min(i + 1, k.length - 1)], u = smooth(cl((t - a[0]) / Math.max(1e-6, b[0] - a[0])));
    const flat = (q) => [q[1], q[2], q[3], ...q[4], q[5] ?? 30], q = flow && k.length > 1 ? glide(k.map((q) => [q[0], ...flat(q)])) : flat(a).map((x, n) => lp(x, flat(b)[n], u));
    const turn = (q[0] + (still ? 0 : .4 * Math.sin(t * .5))) * Math.PI / 180, up = q[1] * Math.PI / 180, far = q[2], to = q.slice(3, 6);
    camera.fov = q[6];
    camera.position.set(to[0] + far * Math.cos(up) * Math.sin(turn), to[1] + far * Math.sin(up), to[2] + far * Math.cos(up) * Math.cos(turn));
    camera.lookAt(...to);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  };

  // điểm 3D ra màn hình, để gắn chữ và mũi tên 2D vào vật: [x, y, có ở trước máy quay không]
  const v = new T.Vector3();
  const P3 = (x, y, z) => { v.set(x, y, z).project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z < 1]; };

  // độ cao mặt trên của vật tại (x,z), để đặt đồ lên nó
  const ray = new T.Raycaster();
  const top = (object, x, z) => { object.updateWorldMatrix(true, true); ray.set(new T.Vector3(x, 100, z), new T.Vector3(0, -1, 0)); return ray.intersectObject(object, true)[0]?.point.y ?? 0; };

  let composer = null, eye = null;
  const passes = async (...middle) => {
    const [{ EffectComposer }, { RenderPass }, { OutputPass }] = await Promise.all(['EffectComposer', 'RenderPass', 'OutputPass'].map((n) => import(`three/addons/postprocessing/${n}.js`)));
    const target = () => new T.WebGLRenderTarget(cv.width, cv.height, { type: T.HalfFloatType, samples: 4 });
    composer = new EffectComposer(r, target());
    const one = new RenderPass(scene, camera), plain = one.render.bind(one);
    one.render = (q, write, read, ...rest) => (eye ? blur(eye, read) : plain(q, write, read, ...rest));
    composer.addPass(one);
    middle.forEach((q) => composer.addPass(q));
    composer.addPass(new OutputPass());
  };
  const glow = async ({ power = .25, spread = .6, from = .9, soft = .01 } = {}) => {
    const { UnrealBloomPass } = await import('three/addons/postprocessing/UnrealBloomPass.js');
    const q = new UnrealBloomPass(new T.Vector2(cv.width / 2, cv.height / 2), power, spread, from);
    q.highPassUniforms.smoothWidth.value = soft; // đèn đang tắt dần mà soft nhỏ thì quầng sáng mất phụt trong một khung
    await passes(q);
  };

  // ống kính thật: chụp cảnh từ nhiều điểm trên mặt kính, mặt phẳng nét đứng yên, rồi cộng lại. Vật càng xa chỗ nét càng nhoè
  let shot = null, sum = null, sheet = null;
  const blur = ({ focus, open, n }, out) => {
    if (!shot) {
      shot = new T.WebGLRenderTarget(cv.width, cv.height, { type: T.HalfFloatType, samples: 4 });
      sum = new T.WebGLRenderTarget(cv.width, cv.height, { type: T.FloatType, depthBuffer: false });
      const m = new T.ShaderMaterial({ uniforms: { map: { value: null }, k: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D map;uniform float k;varying vec2 u;void main(){gl_FragColor=texture2D(map,u)*k;}', depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor });
      sheet = { m, scene: new T.Scene().add(new T.Mesh(new T.PlaneGeometry(2, 2), m)), camera: new T.Camera() };
    }
    const put = (map, k, to) => { sheet.m.uniforms.map.value = map; sheet.m.uniforms.k.value = k; r.setRenderTarget(to); r.render(sheet.scene, sheet.camera); };
    const home = camera.position.clone(), lens = camera.projectionMatrix.clone(), auto = r.autoClear;
    const [x, y, z] = [0, 1, 2].map((i) => new T.Vector3().setFromMatrixColumn(camera.matrixWorld, i));
    const far = Math.max(camera.near, new T.Vector3(...focus).sub(home).dot(z.negate()));
    r.setRenderTarget(sum);
    r.clear();
    for (let i = 0; i < n; i++) {
      const q = open * Math.sqrt((i + .5) / n), a = i * 2.39996, dx = q * Math.cos(a), dy = q * Math.sin(a), e = camera.projectionMatrix.copy(lens).elements;
      camera.position.copy(home).addScaledVector(x, dx).addScaledVector(y, dy);
      e[8] -= e[0] * dx / far;
      e[9] -= e[5] * dy / far;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      camera.updateMatrixWorld();
      r.setRenderTarget(shot);
      r.autoClear = true;
      r.render(scene, camera);
      r.shadowMap.autoUpdate = false;
      r.autoClear = false;
      put(shot.texture, 1 / n, sum);
    }
    camera.position.copy(home);
    camera.projectionMatrix.copy(lens);
    camera.projectionMatrixInverse.copy(lens).invert();
    camera.updateMatrixWorld();
    r.setRenderTarget(out);
    r.clear();
    put(sum.texture, 1, out);
    r.shadowMap.autoUpdate = true;
    r.autoClear = auto;
  };
  // gọi một lần trong setup3d khi phim có dùng render({lens})
  const lens = async () => { if (!composer) await passes(); };

  const box = new T.Box3();
  const render = ({ a = 1, exposure = 1, lens: q } = {}) => {
    if (q && !composer) throw Error('g.render({lens}) cần "await g.lens()" (hoặc g.glow) trong setup3d');
    eye = q && q.open > 0 ? { focus: [0, 0, 0], n: 32, ...q } : null;
    if (eye && window.CHECK) eye.n = Math.min(eye.n, 8); // lúc dò lỗi không cần mịn
    r.toneMappingExposure = exposure;
    free(() => (composer ? composer.render() : (r.clear(), r.render(scene, camera)))); // three.js tạo mã số ngẫu nhiên khi dựng lần đầu, không ảnh hưởng hình
    c.save();
    c.globalAlpha *= a;
    c.drawImage(r.domElement, 0, 0, W, H);
    c.restore();
    if (!window.CHECK) return;
    for (const o of watched) {
      if (!o.visible) continue;
      box.setFromObject(o);
      const ps = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => P3(n & 1 ? box.max.x : box.min.x, n & 2 ? box.max.y : box.min.y, n & 4 ? box.max.z : box.min.z)).filter((p) => p[2]);
      if (!ps.length) continue;
      const xs = ps.map((p) => p[0] * K), ys = ps.map((p) => p[1] * K);
      seen3.push({ name: o.name, s: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] });
    }
  };

  return { T, scene, camera, renderer: r, add, hdri, mat, model, sun, roundBox, glass, water, ice, look, P3, top, glow, lens, render };
}
