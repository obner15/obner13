let scene, camera, renderer, currentSlide = 0;
let objects3D = [];
let animationId;

const slides = [
    {
        title: "¿Qué son las Fracciones?",
        content: "Las fracciones son números que representan <strong>partes de un todo</strong>. Se utilizan para expresar cantidades que no son números enteros completos.",
        color: 0x4a90e2,
        shape: 'sphere'
    },
    {
        title: "Partes de una Fracción",
        content: `Una fracción tiene dos partes:<br><br>
        <div class="fraction"><span class="numerator">3</span><span class="denominator">4</span></div><br><br>
        <strong>Numerador (3):</strong> Partes que tomamos<br>
        <strong>Denominador (4):</strong> Partes totales`,
        color: 0xe74c3c,
        shape: 'box'
    },
    {
        title: "Representación Visual",
        content: "Si dividimos una pizza en <strong>8 partes iguales</strong> y comemos <strong>3 pedazos</strong>, hemos comido <div class='fraction'><span class='numerator'>3</span><span class='denominator'>8</span></div> de la pizza.",
        color: 0xf39c12,
        shape: 'cylinder'
    },
    {
        title: "Tipos de Fracciones",
        content: `<ul>
        <li><strong>Propias:</strong> Numerador < Denominador (1/2, 3/4)</li>
        <li><strong>Impropias:</strong> Numerador ≥ Denominador (5/3, 7/4)</li>
        <li><strong>Mixtas:</strong> Número entero + fracción (2 1/2)</li>
        </ul>`,
        color: 0x9b59b6,
        shape: 'torus'
    },
    {
        title: "Fracciones Equivalentes",
        content: `Son fracciones que representan la <strong>misma cantidad</strong>:<br><br>
        <div class="fraction"><span class="numerator">1</span><span class="denominator">2</span></div> = 
        <div class="fraction"><span class="numerator">2</span><span class="denominator">4</span></div> = 
        <div class="fraction"><span class="numerator">4</span><span class="denominator">8</span></div><br><br>
        Se obtienen multiplicando o dividiendo por el mismo número.`,
        color: 0x1abc9c,
        shape: 'octahedron'
    },
    {
        title: "Simplificar Fracciones",
        content: `Reducir una fracción a su forma más simple:<br><br>
        <div class="fraction"><span class="numerator">6</span><span class="denominator">8</span></div> ÷ 2 = 
        <div class="fraction"><span class="numerator">3</span><span class="denominator">4</span></div><br><br>
        Dividimos numerador y denominador por su <strong>máximo común divisor</strong>.`,
        color: 0xe67e22,
        shape: 'dodecahedron'
    },
    {
        title: "Sumar Fracciones",
        content: `<strong>Mismo denominador:</strong> Sumamos numeradores<br>
        <div class="fraction"><span class="numerator">2</span><span class="denominator">5</span></div> + 
        <div class="fraction"><span class="numerator">1</span><span class="denominator">5</span></div> = 
        <div class="fraction"><span class="numerator">3</span><span class="denominator">5</span></div><br><br>
        <strong>Diferente denominador:</strong> Buscamos común denominador`,
        color: 0x3498db,
        shape: 'cone'
    },
    {
        title: "Restar Fracciones",
        content: `Similar a la suma, pero restamos:<br><br>
        <div class="fraction"><span class="numerator">4</span><span class="denominator">7</span></div> - 
        <div class="fraction"><span class="numerator">2</span><span class="denominator">7</span></div> = 
        <div class="fraction"><span class="numerator">2</span><span class="denominator">7</span></div><br><br>
        El denominador <strong>permanece igual</strong>.`,
        color: 0xe91e63,
        shape: 'tetrahedron'
    },
    {
        title: "Multiplicar Fracciones",
        content: `Multiplicamos numeradores y denominadores:<br><br>
        <div class="fraction"><span class="numerator">2</span><span class="denominator">3</span></div> × 
        <div class="fraction"><span class="numerator">3</span><span class="denominator">4</span></div> = 
        <div class="fraction"><span class="numerator">6</span><span class="denominator">12</span></div> = 
        <div class="fraction"><span class="numerator">1</span><span class="denominator">2</span></div><br><br>
        Luego <strong>simplificamos</strong> el resultado.`,
        color: 0x00bcd4,
        shape: 'torusknot'
    },
    {
        title: "¡Practica las Fracciones!",
        content: `Las fracciones están en todas partes:<br><br>
        <ul>
        <li>Cocina: 1/2 taza de azúcar</li>
        <li>Tiempo: 1/4 de hora = 15 minutos</li>
        <li>Dinero: 3/4 de dólar = 75 centavos</li>
        </ul><br>
        <strong>¡Sigue practicando para dominarlas!</strong>`,
        color: 0x8bc34a,
        shape: 'icosahedron'
    }
];

function init() {
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 10, 50);

    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;

    renderer = new THREE.WebGLRenderer({ 
        canvas: document.getElementById('canvas3d'),
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 1);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffffff, 0.5);
    pointLight2.position.set(-10, -10, 5);
    scene.add(pointLight2);

    createSlideObjects();
    updateSlide();
    animate();

    document.getElementById('prev-btn').addEventListener('click', previousSlide);
    document.getElementById('next-btn').addEventListener('click', nextSlide);
    document.addEventListener('keydown', handleKeyPress);
    window.addEventListener('resize', onWindowResize);
}

function createSlideObjects() {
    const shapes = {
        'sphere': () => new THREE.SphereGeometry(1, 32, 32),
        'box': () => new THREE.BoxGeometry(2, 2, 2),
        'cylinder': () => new THREE.CylinderGeometry(1, 1, 2, 32),
        'torus': () => new THREE.TorusGeometry(1, 0.4, 16, 100),
        'octahedron': () => new THREE.OctahedronGeometry(1.5),
        'dodecahedron': () => new THREE.DodecahedronGeometry(1.5),
        'cone': () => new THREE.ConeGeometry(1, 2, 32),
        'tetrahedron': () => new THREE.TetrahedronGeometry(1.5),
        'torusknot': () => new THREE.TorusKnotGeometry(1, 0.3, 100, 16),
        'icosahedron': () => new THREE.IcosahedronGeometry(1.5)
    };

    slides.forEach((slide, index) => {
        const geometry = shapes[slide.shape]();
        const material = new THREE.MeshPhongMaterial({
            color: slide.color,
            shininess: 100,
            specular: 0x444444,
            transparent: true,
            opacity: 0.9
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.visible = index === 0;
        
        const group = new THREE.Group();
        group.add(mesh);
        
        for (let i = 0; i < 20; i++) {
            const particleGeometry = new THREE.SphereGeometry(0.05, 8, 8);
            const particleMaterial = new THREE.MeshBasicMaterial({
                color: slide.color,
                transparent: true,
                opacity: 0.6
            });
            const particle = new THREE.Mesh(particleGeometry, particleMaterial);
            
            const angle = (i / 20) * Math.PI * 2;
            const radius = 3;
            particle.position.x = Math.cos(angle) * radius;
            particle.position.y = Math.sin(angle) * radius;
            particle.position.z = (Math.random() - 0.5) * 2;
            
            particle.userData = { 
                angle: angle,
                radius: radius,
                speed: 0.5 + Math.random() * 0.5
            };
            
            group.add(particle);
        }
        
        scene.add(group);
        objects3D.push(group);
    });
}

function updateSlide() {
    const slide = slides[currentSlide];
    
    document.getElementById('slide-title').innerHTML = slide.title;
    document.getElementById('slide-text').innerHTML = slide.content;
    document.getElementById('current-slide').textContent = currentSlide + 1;
    document.getElementById('total-slides').textContent = slides.length;
    
    const progress = ((currentSlide + 1) / slides.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    
    document.getElementById('prev-btn').disabled = currentSlide === 0;
    document.getElementById('next-btn').disabled = currentSlide === slides.length - 1;
    
    objects3D.forEach((obj, index) => {
        obj.visible = index === currentSlide;
        if (index === currentSlide) {
            obj.scale.set(0.1, 0.1, 0.1);
            animateScale(obj, 1, 500);
        }
    });
    
    const slideContent = document.getElementById('slide-content');
    slideContent.style.animation = 'none';
    setTimeout(() => {
        slideContent.style.animation = 'fadeIn 0.8s ease-in-out';
    }, 10);
}

function animateScale(object, targetScale, duration) {
    const startScale = object.scale.x;
    const startTime = Date.now();
    
    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        const scale = startScale + (targetScale - startScale) * easeProgress;
        object.scale.set(scale, scale, scale);
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    update();
}

function animate() {
    animationId = requestAnimationFrame(animate);
    
    const time = Date.now() * 0.001;
    
    objects3D.forEach((group, index) => {
        if (group.visible) {
            const mainObject = group.children[0];
            mainObject.rotation.x = time * 0.5;
            mainObject.rotation.y = time * 0.7;
            
            for (let i = 1; i < group.children.length; i++) {
                const particle = group.children[i];
                const userData = particle.userData;
                
                userData.angle += 0.01 * userData.speed;
                particle.position.x = Math.cos(userData.angle) * userData.radius;
                particle.position.y = Math.sin(userData.angle) * userData.radius;
                particle.position.z = Math.sin(userData.angle * 2) * 1;
                
                particle.rotation.x = time * 2;
                particle.rotation.y = time * 2;
            }
        }
    });
    
    renderer.render(scene, camera);
}

function nextSlide() {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        updateSlide();
    }
}

function previousSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

function handleKeyPress(event) {
    if (event.key === 'ArrowRight' || event.key === ' ') {
        nextSlide();
    } else if (event.key === 'ArrowLeft') {
        previousSlide();
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

window.addEventListener('load', init);
