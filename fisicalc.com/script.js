// Variables globales para control de animaciones
let animationIntervals = {};
let animationStates = {};

// Función para cambiar entre las leyes
function showLaw(lawNumber) {
    // Detener todas las animaciones activas
    Object.keys(animationIntervals).forEach(key => {
        clearInterval(animationIntervals[key]);
        delete animationIntervals[key];
    });
    
    // Ocultar todas las secciones
    document.querySelectorAll('.law-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remover clase active de todos los botones
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Mostrar la sección seleccionada
    document.getElementById(`law${lawNumber}`).classList.add('active');
    
    // Activar el botón correspondiente
    event.target.classList.add('active');
    
    // Configurar eventos de clic para pausar/reanudar
    setupAnimationControls(lawNumber);
}

// Configurar controles de animación
function setupAnimationControls(lawNumber) {
    const animation = document.getElementById(`animation${lawNumber}`);
    if (animation) {
        animation.onclick = () => toggleAnimation(lawNumber);
        animationStates[lawNumber] = { running: false, paused: false };
    }
}

// Alternar entre pausar y reanudar animación
function toggleAnimation(lawNumber) {
    const state = animationStates[lawNumber];
    const animation = document.getElementById(`animation${lawNumber}`);
    
    if (state.running) {
        if (state.paused) {
            // Reanudar
            startAnimationLoop(lawNumber);
            animation.classList.remove('paused');
            state.paused = false;
        } else {
            // Pausar
            clearInterval(animationIntervals[lawNumber]);
            animation.classList.add('paused');
            state.paused = true;
        }
    }
}

// Iniciar bucle de animación
function startAnimationLoop(lawNumber) {
    const state = animationStates[lawNumber];
    if (!state || state.paused) return;
    
    const duration = getAnimationDuration(lawNumber);
    
    animationIntervals[lawNumber] = setInterval(() => {
        if (!state.paused) {
            executeAnimation(lawNumber);
        }
    }, duration);
}

// Obtener duración de animación según la ley
function getAnimationDuration(lawNumber) {
    const durations = {
        1: 3000, // Inercia
        2: 2500, // F=ma
        3: 2000, // Acción-Reacción
        4: 3500, // Colisión
        5: 2800  // Torque
    };
    return durations[lawNumber] || 3000;
}

// Ejecutar animación específica
function executeAnimation(lawNumber) {
    switch(lawNumber) {
        case 1: runLaw1Animation(); break;
        case 2: runLaw2Animation(); break;
        case 3: runLaw3Animation(); break;
        case 4: runLaw4Animation(); break;
        case 5: runLaw5Animation(); break;
    }
}

// Primera Ley de Newton - Inercia
function calculateLaw1() {
    const velocity = parseFloat(document.getElementById('v1').value);
    const time = parseFloat(document.getElementById('t1').value);
    
    const distance = velocity * time;
    const isNegative = velocity < 0;
    const direction = isNegative ? 'izquierda' : 'derecha';
    
    const result = `
        <h4>Resultado:</h4>
        <p><strong>Velocidad inicial:</strong> ${velocity} m/s ${isNegative ? '(hacia la izquierda)' : '(hacia la derecha)'}</p>
        <p><strong>Tiempo transcurrido:</strong> ${time} s</p>
        <p><strong>Distancia recorrida:</strong> ${Math.abs(distance)} m hacia la ${direction}</p>
        <p><strong>Velocidad final:</strong> ${velocity} m/s (sin fuerzas externas)</p>
        <p class="explanation-text">El objeto mantiene su velocidad constante debido a la inercia.</p>
    `;
    
    document.getElementById('result1').innerHTML = result;
    
    // Animación mejorada con dirección
    const object = document.getElementById('object1');
    const animation = document.getElementById('animation1');
    const directionIndicator = document.getElementById('direction1');
    const velocityVector = document.getElementById('vector1');
    
    // Mostrar indicador de dirección
    directionIndicator.innerHTML = isNegative ? '← Izquierda' : '→ Derecha';
    directionIndicator.classList.add('show');
    
    // Configurar vector de velocidad
    velocityVector.className = `velocity-vector ${isNegative ? 'negative' : 'positive'}`;
    velocityVector.style.opacity = '1';
    velocityVector.style.left = isNegative ? '200px' : '50px';
    velocityVector.style.width = '100px';
    
    // Posición inicial y final basada en la dirección
    const startPos = isNegative ? 320 : 20;
    const endPos = isNegative ? 20 : 320;
    
    // Crear líneas de velocidad en la dirección correcta
    createDirectionalSpeedLines(animation, isNegative);
    
    object.style.left = startPos + 'px';
    object.style.transform = `translateY(-50%) scale(1) ${isNegative ? 'scaleX(-1)' : 'scaleX(1)'}`;
    
    setTimeout(() => {
        object.style.left = endPos + 'px';
        object.style.animation = 'glow 2s ease-in-out';
        createDirectionalTrail(animation, startPos, endPos, isNegative);
    }, 100);
    
    // Crear partículas flotantes
    setTimeout(() => {
        createDirectionalParticles(animation, 5, isNegative);
    }, 500);
    
    // Ocultar indicadores después de la animación
    setTimeout(() => {
        directionIndicator.classList.remove('show');
        velocityVector.style.opacity = '0';
    }, 2500);
    
    // Marcar animación como completada
    animationStates[1] = { running: false, paused: false, completed: true };
}

// Segunda Ley de Newton - F = ma
function calculateLaw2() {
    const mass = parseFloat(document.getElementById('mass').value);
    const acceleration = parseFloat(document.getElementById('acceleration').value);
    
    const force = mass * acceleration;
    const isNegative = acceleration < 0;
    
    // Calcular velocidad después de 1 segundo
    const finalVelocity = acceleration * 1;
    const distance = 0.5 * acceleration * 1 * 1; // d = 1/2 * a * t²
    
    const result = `
        <h4>Resultado:</h4>
        <p><strong>Masa:</strong> ${mass} kg</p>
        <p><strong>Aceleración:</strong> ${acceleration} m/s² ${isNegative ? '(desaceleración/hacia izquierda)' : '(hacia derecha)'}</p>
        <p><strong>Fuerza aplicada:</strong> ${force} N ${isNegative ? '(hacia izquierda)' : '(hacia derecha)'}</p>
        <p><strong>Velocidad después de 1s:</strong> ${finalVelocity} m/s</p>
        <p><strong>Distancia en 1s:</strong> ${Math.abs(distance).toFixed(2)} m</p>
        <p class="explanation-text">F = m × a = ${mass} × ${acceleration} = ${force} N</p>
    `;
    
    document.getElementById('result2').innerHTML = result;
    
    // Animación mejorada con dirección
    const object = document.getElementById('object2');
    const arrow = document.getElementById('arrow2');
    const animation = document.getElementById('animation2');
    const directionIndicator = document.getElementById('direction2');
    const velocityVector = document.getElementById('vector2');
    
    // Mostrar indicador de dirección
    directionIndicator.innerHTML = isNegative ? '← Desaceleración' : '→ Aceleración';
    directionIndicator.classList.add('show');
    
    // Configurar vector de velocidad
    velocityVector.className = `velocity-vector ${isNegative ? 'negative' : 'positive'}`;
    velocityVector.style.opacity = '1';
    
    // Crear campo de fuerza
    createForceField(animation);
    
    // Posición inicial basada en la dirección
    const startPos = isNegative ? 280 : 20;
    object.style.left = startPos + 'px';
    object.style.transform = `translateY(-50%) scale(1) ${isNegative ? 'scaleX(-1)' : 'scaleX(1)'}`;
    
    // Configurar flecha según dirección
    arrow.style.opacity = '1';
    arrow.innerHTML = isNegative ? '←' : '→';
    arrow.className = `force-arrow ${isNegative ? 'left' : 'right'}`;
    arrow.style.left = isNegative ? (startPos - 60) + 'px' : (startPos + 60) + 'px';
    
    const movement = Math.abs(acceleration) * 25;
    const finalPosition = isNegative ? 
        Math.max(20, startPos - movement) : 
        Math.min(280, startPos + movement);
    
    // Configurar vector de velocidad
    velocityVector.style.left = isNegative ? finalPosition + 'px' : startPos + 'px';
    velocityVector.style.width = Math.abs(finalPosition - startPos) + 'px';
    
    setTimeout(() => {
        object.style.left = `${finalPosition}px`;
        object.style.animation = 'shake 0.5s ease-in-out';
        createEnergyWave(animation, (startPos + finalPosition) / 2, 90);
    }, 100);
    
    // Crear partículas de aceleración
    setTimeout(() => {
        createDirectionalAccelerationParticles(animation, acceleration, isNegative);
    }, 300);
    
    setTimeout(() => {
        arrow.style.opacity = '0';
        directionIndicator.classList.remove('show');
        velocityVector.style.opacity = '0';
    }, 1800);
    
    // Marcar animación como completada
    animationStates[2] = { running: false, paused: false, completed: true };
}

// Tercera Ley de Newton - Acción y Reacción
function calculateLaw3() {
    const force = parseFloat(document.getElementById('force3').value);
    const mass1 = parseFloat(document.getElementById('mass1').value);
    const mass2 = parseFloat(document.getElementById('mass2').value);
    
    // Calcular aceleraciones (F = ma, entonces a = F/m)
    const acceleration1 = force / mass1;
    const acceleration2 = force / mass2;
    
    const result = `
        <h4>Resultado:</h4>
        <p><strong>Fuerza aplicada:</strong> ${force} N</p>
        <p><strong>Fuerza de reacción:</strong> -${force} N</p>
        <p><strong>Masa objeto 1:</strong> ${mass1} kg → Aceleración: ${acceleration1.toFixed(2)} m/s²</p>
        <p><strong>Masa objeto 2:</strong> ${mass2} kg → Aceleración: ${acceleration2.toFixed(2)} m/s²</p>
        <p class="explanation-text">Las fuerzas son iguales y opuestas, pero las aceleraciones dependen de la masa.</p>
        <p class="explanation-text">Objeto más liviano acelera más: a₁ = ${acceleration1.toFixed(2)} > a₂ = ${acceleration2.toFixed(2)}</p>
    `;
    
    document.getElementById('result3').innerHTML = result;
    
    // Animación mejorada
    const objectA = document.getElementById('objectA');
    const objectB = document.getElementById('objectB');
    const arrowLeft = document.querySelector('.arrow-left');
    const arrowRight = document.querySelector('.arrow-right');
    const animation = document.getElementById('animation3');
    
    // Crear onda de impacto
    createImpactWave(animation);
    
    // Mostrar flechas con efecto
    arrowLeft.style.opacity = '1';
    arrowRight.style.opacity = '1';
    
    // Animar objetos con efectos mejorados
    setTimeout(() => {
        objectA.style.animation = 'bounce 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        objectB.style.animation = 'bounceRight 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        // Crear partículas de impacto
        createImpactParticles(animation);
    }, 100);
    
    // Crear ondas de energía
    setTimeout(() => {
        createEnergyWave(animation, animation.offsetWidth / 2, 90);
    }, 600);
    
    // Ocultar flechas después de la animación
    setTimeout(() => {
        arrowLeft.style.opacity = '0';
        arrowRight.style.opacity = '0';
        objectA.style.animation = '';
        objectB.style.animation = '';
    }, 1800);
    
    // Marcar animación como completada
    animationStates[3] = { running: false, paused: false, completed: true };
}

// Colisión - Conservación del Momento
function calculateCollision() {
    const m1 = parseFloat(document.getElementById('m1').value);
    const v1i = parseFloat(document.getElementById('v1i').value);
    const m2 = parseFloat(document.getElementById('m2').value);
    const v2i = parseFloat(document.getElementById('v2i').value);
    
    // Fórmulas para colisión elástica
    const v1f = ((m1 - m2) * v1i + 2 * m2 * v2i) / (m1 + m2);
    const v2f = ((m2 - m1) * v2i + 2 * m1 * v1i) / (m1 + m2);
    
    // Momento inicial y final
    const momentumInitial = m1 * v1i + m2 * v2i;
    const momentumFinal = m1 * v1f + m2 * v2f;
    
    const result = `
        <h4>Resultado:</h4>
        <p><strong>Velocidades iniciales:</strong> v₁ = ${v1i} m/s, v₂ = ${v2i} m/s</p>
        <p><strong>Momento inicial:</strong> ${momentumInitial.toFixed(2)} kg·m/s</p>
        <p><strong>Momento final:</strong> ${momentumFinal.toFixed(2)} kg·m/s</p>
        <p><strong>Velocidades finales:</strong> v₁ = ${v1f.toFixed(2)} m/s, v₂ = ${v2f.toFixed(2)} m/s</p>
        <p class="explanation-text">El momento se conserva: ${momentumInitial.toFixed(2)} = ${momentumFinal.toFixed(2)}</p>
    `;
    
    document.getElementById('result4').innerHTML = result;
    
    // Animación mejorada con direcciones realistas
    const ball1 = document.getElementById('ball1');
    const ball2 = document.getElementById('ball2');
    const animation = document.getElementById('animation4');
    
    // Posiciones iniciales basadas en velocidades
    const ball1StartPos = v1i >= 0 ? 30 : 250;
    const ball2StartPos = v2i >= 0 ? 30 : 250;
    
    // Si ambas pelotas van en la misma dirección, separarlas
    if ((v1i >= 0 && v2i >= 0) || (v1i < 0 && v2i < 0)) {
        ball1.style.left = '30px';
        ball2.style.left = '200px';
    } else {
        ball1.style.left = ball1StartPos + 'px';
        ball2.style.left = ball2StartPos + 'px';
    }
    
    ball1.style.transform = 'translateY(-50%) scale(1)';
    ball2.style.transform = 'translateY(-50%) scale(1)';
    
    // Crear estelas direccionales
    createDirectionalCollisionTrails(animation, v1i, v2i);
    
    setTimeout(() => {
        animateCollisionWithDirection(ball1, ball2, v1i, v2i, v1f, v2f);
    }, 100);
    
    // Crear efecto de explosión en el momento de colisión
    setTimeout(() => {
        createCollisionBurst(animation);
        createEnergyWave(animation, 150, 90);
        createImpactParticles(animation);
    }, 1250);
    
    // Marcar animación como completada
    animationStates[4] = { running: false, paused: false, completed: true };
}

// Torque - Momento de Fuerza
function calculateTorque() {
    const force = parseFloat(document.getElementById('force').value);
    const distance = parseFloat(document.getElementById('distance').value);
    const angle = parseFloat(document.getElementById('angle').value);
    
    const angleRad = angle * Math.PI / 180;
    const torque = force * distance * Math.sin(angleRad);
    const isClockwise = torque > 0;
    
    const result = `
        <h4>Resultado:</h4>
        <p><strong>Fuerza aplicada:</strong> ${force} N</p>
        <p><strong>Distancia al eje:</strong> ${distance} m</p>
        <p><strong>Ángulo de aplicación:</strong> ${angle}°</p>
        <p><strong>Torque resultante:</strong> ${torque.toFixed(2)} N·m ${isClockwise ? '(Horario ↻)' : '(Antihorario ↺)'}</p>
        <p class="explanation-text">τ = ${force} × ${distance} × sin(${angle}°) = ${torque.toFixed(2)} N·m</p>
        <p class="explanation-text">Dirección: ${isClockwise ? 'Rotación horaria' : 'Rotación antihoraria'}</p>
    `;
    
    document.getElementById('result5').innerHTML = result;
    
    // Animación mejorada y más visual
    const rotatingArm = document.getElementById('rotatingArm');
    const forceVector = document.getElementById('forceVector');
    const rotationIndicator = document.getElementById('rotationIndicator');
    const angleArc = document.getElementById('angleArc');
    const torqueArrow = document.getElementById('torqueArrow');
    const distanceMarker = document.querySelector('.distance-marker');
    const animation = document.getElementById('animation5');
    
    // Crear campo de fuerza rotacional
    createRotationalField(animation);
    
    // Mostrar elementos visuales
    forceVector.style.opacity = '1';
    rotationIndicator.style.opacity = '1';
    angleArc.style.opacity = '1';
    torqueArrow.style.opacity = '1';
    distanceMarker.style.opacity = '1';
    
    // Configurar dirección de rotación
    rotationIndicator.innerHTML = isClockwise ? '↻' : '↺';
    torqueArrow.innerHTML = isClockwise ? '↻' : '↺';
    
    // Configurar ángulo del arco
    angleArc.style.transform = `rotate(${-45 + (angle * 0.5)}deg)`;
    
    setTimeout(() => {
        // Animar rotación del brazo
        const rotationAngle = isClockwise ? 45 : -45;
        rotatingArm.style.animation = isClockwise ? 
            'rotate-clockwise 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' :
            'rotate-counterclockwise 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        // Crear partículas rotacionales direccionales
        createEnhancedRotationalParticles(animation, torque, isClockwise);
    }, 100);
    
    // Crear ondas de energía rotacional
    setTimeout(() => {
        createEnergyWave(animation, animation.offsetWidth / 2, 90);
    }, 750);
    
    // Ocultar elementos al finalizar
    setTimeout(() => {
        forceVector.style.opacity = '0';
        rotationIndicator.style.opacity = '0';
        angleArc.style.opacity = '0';
        torqueArrow.style.opacity = '0';
        distanceMarker.style.opacity = '0';
        rotatingArm.style.animation = '';
        rotatingArm.style.transform = 'rotate(0deg)';
    }, 2000);
    
    // Marcar animación como completada
    animationStates[5] = { running: false, paused: false, completed: true };
}

// Funciones para ejecutar animaciones individuales en bucle
function runLaw1Animation() {
    const velocity = parseFloat(document.getElementById('v1').value) || 10;
    const isNegative = velocity < 0;
    
    const object = document.getElementById('object1');
    const animation = document.getElementById('animation1');
    const directionIndicator = document.getElementById('direction1');
    const velocityVector = document.getElementById('vector1');
    
    // Reset posición
    const startPos = isNegative ? 320 : 20;
    const endPos = isNegative ? 20 : 320;
    
    object.style.transition = 'none';
    object.style.left = startPos + 'px';
    object.style.transform = `translateY(-50%) scale(1) ${isNegative ? 'scaleX(-1)' : 'scaleX(1)'}`;
    
    // Mostrar indicadores
    directionIndicator.innerHTML = isNegative ? '← Izquierda' : '→ Derecha';
    directionIndicator.classList.add('show');
    velocityVector.className = `velocity-vector ${isNegative ? 'negative' : 'positive'}`;
    velocityVector.style.opacity = '1';
    
    setTimeout(() => {
        object.style.transition = 'left 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        object.style.left = endPos + 'px';
        createDirectionalSpeedLines(animation, isNegative);
        createDirectionalTrail(animation, startPos, endPos, isNegative);
    }, 100);
    
    setTimeout(() => {
        createDirectionalParticles(animation, 3, isNegative);
    }, 500);
}

function runLaw2Animation() {
    const acceleration = parseFloat(document.getElementById('acceleration').value) || 2;
    const isNegative = acceleration < 0;
    
    const object = document.getElementById('object2');
    const arrow = document.getElementById('arrow2');
    const animation = document.getElementById('animation2');
    const directionIndicator = document.getElementById('direction2');
    
    // Reset posición
    const startPos = isNegative ? 280 : 20;
    object.style.transition = 'none';
    object.style.left = startPos + 'px';
    object.style.transform = `translateY(-50%) scale(1) ${isNegative ? 'scaleX(-1)' : 'scaleX(1)'}`;
    
    // Configurar indicadores
    directionIndicator.innerHTML = isNegative ? '← Desaceleración' : '→ Aceleración';
    directionIndicator.classList.add('show');
    
    arrow.style.opacity = '1';
    arrow.innerHTML = isNegative ? '←' : '→';
    arrow.style.left = isNegative ? (startPos - 60) + 'px' : (startPos + 60) + 'px';
    
    const movement = Math.abs(acceleration) * 25;
    const finalPosition = isNegative ? 
        Math.max(20, startPos - movement) : 
        Math.min(280, startPos + movement);
    
    setTimeout(() => {
        object.style.transition = 'left 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        object.style.left = finalPosition + 'px';
        createEnergyWave(animation, (startPos + finalPosition) / 2, 90);
    }, 100);
    
    setTimeout(() => {
        arrow.style.opacity = '0';
    }, 1500);
}

function runLaw3Animation() {
    const objectA = document.getElementById('objectA');
    const objectB = document.getElementById('objectB');
    const arrowLeft = document.querySelector('.arrow-left');
    const arrowRight = document.querySelector('.arrow-right');
    const animation = document.getElementById('animation3');
    
    // Reset animaciones
    objectA.style.animation = '';
    objectB.style.animation = '';
    
    // Mostrar flechas
    arrowLeft.style.opacity = '1';
    arrowRight.style.opacity = '1';
    
    setTimeout(() => {
        objectA.style.animation = 'bounce 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        objectB.style.animation = 'bounceRight 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        createImpactParticles(animation);
    }, 100);
    
    setTimeout(() => {
        createEnergyWave(animation, animation.offsetWidth / 2, 90);
    }, 600);
    
    setTimeout(() => {
        arrowLeft.style.opacity = '0';
        arrowRight.style.opacity = '0';
    }, 1500);
}

function runLaw4Animation() {
    const ball1 = document.getElementById('ball1');
    const ball2 = document.getElementById('ball2');
    const animation = document.getElementById('animation4');
    
    // Reset posiciones
    ball1.style.transition = 'none';
    ball2.style.transition = 'none';
    ball1.style.animation = '';
    ball2.style.animation = '';
    ball1.style.left = '30px';
    ball2.style.left = '200px';
    
    setTimeout(() => {
        ball1.style.transition = 'left 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        ball2.style.transition = 'left 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        ball1.style.animation = 'collisionMove 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        ball2.style.animation = 'collisionRebound 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    }, 100);
    
    setTimeout(() => {
        createCollisionBurst(animation);
        createEnergyWave(animation, 150, 90);
        createImpactParticles(animation);
    }, 1250);
}

function runLaw5Animation() {
    const force = parseFloat(document.getElementById('force').value) || 50;
    const torque = force * 2; // Usar valores por defecto
    const isClockwise = torque > 0;
    
    const rotatingArm = document.getElementById('rotatingArm');
    const forceVector = document.getElementById('forceVector');
    const rotationIndicator = document.getElementById('rotationIndicator');
    const angleArc = document.getElementById('angleArc');
    const torqueArrow = document.getElementById('torqueArrow');
    const animation = document.getElementById('animation5');
    
    // Reset elementos
    rotatingArm.style.animation = '';
    rotatingArm.style.transform = 'rotate(0deg)';
    forceVector.style.opacity = '0';
    rotationIndicator.style.opacity = '0';
    angleArc.style.opacity = '0';
    torqueArrow.style.opacity = '0';
    
    setTimeout(() => {
        forceVector.style.opacity = '1';
        rotationIndicator.style.opacity = '1';
        angleArc.style.opacity = '1';
        torqueArrow.style.opacity = '1';
        
        rotationIndicator.innerHTML = isClockwise ? '↻' : '↺';
        torqueArrow.innerHTML = isClockwise ? '↻' : '↺';
        
        rotatingArm.style.animation = isClockwise ? 
            'rotate-clockwise 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' :
            'rotate-counterclockwise 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        createEnhancedRotationalParticles(animation, torque, isClockwise);
    }, 100);
    
    setTimeout(() => {
        createEnergyWave(animation, animation.offsetWidth / 2, 90);
    }, 750);
    
    setTimeout(() => {
        forceVector.style.opacity = '0';
        rotationIndicator.style.opacity = '0';
        angleArc.style.opacity = '0';
        torqueArrow.style.opacity = '0';
    }, 1800);
}

// Funciones auxiliares para efectos visuales avanzados

// Crear líneas de velocidad
function createSpeedLines(container) {
    const speedLine = document.createElement('div');
    speedLine.className = 'speed-lines';
    container.appendChild(speedLine);
    
    setTimeout(() => {
        speedLine.remove();
    }, 1000);
}

// Crear líneas de velocidad direccionales
function createDirectionalSpeedLines(container, isNegative) {
    const speedLine = document.createElement('div');
    speedLine.className = 'speed-lines';
    speedLine.style.background = isNegative ? 
        'linear-gradient(90deg, #00ff00 0%, transparent 50%, transparent 100%)' :
        'linear-gradient(90deg, transparent 0%, transparent 50%, #00ff00 100%)';
    speedLine.style.boxShadow = '0 0 5px #00ff00';
    container.appendChild(speedLine);
    
    setTimeout(() => {
        speedLine.remove();
    }, 1000);
}

// Crear estela de movimiento
function createTrail(container, startX, endX) {
    const trail = document.createElement('div');
    trail.className = 'trail';
    trail.style.left = Math.min(startX, endX) + 'px';
    trail.style.width = Math.abs(endX - startX) + 'px';
    container.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 1000);
}

// Crear estela direccional
function createDirectionalTrail(container, startX, endX, isNegative) {
    const trail = document.createElement('div');
    trail.className = 'trail';
    trail.style.left = Math.min(startX, endX) + 'px';
    trail.style.width = Math.abs(endX - startX) + 'px';
    trail.style.background = isNegative ?
        'linear-gradient(90deg, #00ff00, transparent)' :
        'linear-gradient(90deg, transparent, #00ff00)';
    trail.style.boxShadow = '0 0 5px #00ff00';
    container.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 1000);
}

// Crear partículas flotantes
function createParticles(container, count) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * container.offsetWidth + 'px';
        particle.style.top = Math.random() * container.offsetHeight + 'px';
        particle.style.animation = `particleFloat ${1 + Math.random()}s ease-out`;
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

// Crear partículas direccionales
function createDirectionalParticles(container, count, isNegative) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.background = isNegative ? '#ff0000' : '#00ff00';
        particle.style.boxShadow = isNegative ? '0 0 5px #ff0000' : '0 0 5px #00ff00';
        
        const startX = isNegative ? container.offsetWidth * 0.8 : container.offsetWidth * 0.2;
        particle.style.left = (startX + Math.random() * 50) + 'px';
        particle.style.top = Math.random() * container.offsetHeight + 'px';
        
        const moveDirection = isNegative ? -30 : 30;
        particle.style.animation = `particleFloat ${1 + Math.random()}s ease-out`;
        particle.style.transform = `translateX(${moveDirection}px)`;
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

// Crear campo de fuerza
function createForceField(container) {
    const field = document.createElement('div');
    field.className = 'force-field';
    container.appendChild(field);
    
    setTimeout(() => {
        field.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        field.style.opacity = '0';
        setTimeout(() => field.remove(), 500);
    }, 1500);
}

// Crear onda de energía
function createEnergyWave(container, x, y) {
    const wave = document.createElement('div');
    wave.className = 'energy-wave';
    wave.style.left = x + 'px';
    wave.style.top = y + 'px';
    container.appendChild(wave);
    
    setTimeout(() => {
        wave.remove();
    }, 1500);
}

// Crear partículas de aceleración
function createAccelerationParticles(container, acceleration) {
    const particleCount = Math.min(10, Math.max(3, Math.floor(Math.abs(acceleration))));
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = (50 + i * 20) + 'px';
            particle.style.top = (80 + Math.random() * 20) + 'px';
            particle.style.background = '#ff6b6b';
            particle.style.animation = `particleFloat ${0.8 + Math.random() * 0.4}s ease-out`;
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1200);
        }, i * 100);
    }
}

// Crear partículas de aceleración direccionales
function createDirectionalAccelerationParticles(container, acceleration, isNegative) {
    const particleCount = Math.min(10, Math.max(3, Math.floor(Math.abs(acceleration))));
    const color = isNegative ? '#ff0000' : '#00ff00';
    const shadowColor = isNegative ? '#ff0000' : '#00ff00';
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const baseX = isNegative ? 250 : 50;
            particle.style.left = (baseX + (isNegative ? -i * 20 : i * 20)) + 'px';
            particle.style.top = (80 + Math.random() * 20) + 'px';
            particle.style.background = color;
            particle.style.boxShadow = `0 0 8px ${shadowColor}`;
            
            const moveDirection = isNegative ? -20 : 20;
            particle.style.animation = `particleFloat ${0.8 + Math.random() * 0.4}s ease-out`;
            particle.style.transform = `translateX(${moveDirection}px)`;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1200);
        }, i * 100);
    }
}

// Crear onda de impacto
function createImpactWave(container) {
    const wave = document.createElement('div');
    wave.className = 'impact-wave';
    container.appendChild(wave);
    
    setTimeout(() => {
        wave.style.animation = 'energyExpand 1s ease-out';
    }, 100);
    
    setTimeout(() => {
        wave.remove();
    }, 1100);
}

// Crear partículas de impacto
function createImpactParticles(container) {
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = (container.offsetWidth / 2 - 2) + 'px';
        particle.style.top = (container.offsetHeight / 2 - 2) + 'px';
        particle.style.background = '#ff0000';
        particle.style.boxShadow = '0 0 8px #ff0000';
        
        const angle = (i * 45) * Math.PI / 180;
        const distance = 30 + Math.random() * 20;
        const finalX = Math.cos(angle) * distance;
        const finalY = Math.sin(angle) * distance;
        
        particle.style.animation = `particleFloat 1s ease-out`;
        particle.style.transform = `translate(${finalX}px, ${finalY}px)`;
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Crear explosión de colisión
function createCollisionBurst(container) {
    const burst = document.createElement('div');
    burst.className = 'collision-effect';
    burst.innerHTML = '💥';
    container.appendChild(burst);
    
    setTimeout(() => {
        burst.remove();
    }, 800);
}

// Crear campo rotacional
function createRotationalField(container) {
    const field = document.createElement('div');
    field.className = 'force-field';
    field.style.background = 'radial-gradient(circle at center, rgba(255, 193, 7, 0.2) 0%, transparent 70%)';
    container.appendChild(field);
    
    setTimeout(() => {
        field.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        field.style.opacity = '0';
        setTimeout(() => field.remove(), 500);
    }, 1800);
}

// Crear partículas rotacionales
function createRotationalParticles(container, torque) {
    const particleCount = Math.min(12, Math.max(4, Math.floor(Math.abs(torque) / 10)));
    const centerX = container.offsetWidth / 2;
    const centerY = container.offsetHeight / 2;
    const isClockwise = torque > 0;
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.background = isClockwise ? '#00ff00' : '#00cc00';
            particle.style.boxShadow = isClockwise ? '0 0 8px #00ff00' : '0 0 8px #00cc00';
            
            const angle = (i * (360 / particleCount)) * Math.PI / 180;
            const radius = 40 + Math.random() * 20;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            // Animación rotacional direccional
            const rotationDirection = isClockwise ? 'rotate(360deg)' : 'rotate(-360deg)';
            particle.style.animation = `particleFloat ${1 + Math.random() * 0.5}s ease-out`;
            particle.style.transform = rotationDirection;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1500);
        }, i * 50);
    }
}

// Crear estelas de colisión direccionales
function createDirectionalCollisionTrails(container, v1i, v2i) {
    // Estela para objeto 1
    if (v1i !== 0) {
        const trail1 = document.createElement('div');
        trail1.className = 'trail';
        trail1.style.left = v1i > 0 ? '30px' : '200px';
        trail1.style.width = '50px';
        trail1.style.background = v1i > 0 ?
            'linear-gradient(90deg, transparent, #00ff00)' :
            'linear-gradient(90deg, #00ff00, transparent)';
        trail1.style.boxShadow = '0 0 5px #00ff00';
        container.appendChild(trail1);
        
        setTimeout(() => trail1.remove(), 1000);
    }
    
    // Estela para objeto 2
    if (v2i !== 0) {
        const trail2 = document.createElement('div');
        trail2.className = 'trail';
        trail2.style.left = v2i > 0 ? '30px' : '200px';
        trail2.style.width = '50px';
        trail2.style.background = v2i > 0 ?
            'linear-gradient(90deg, transparent, #00cc00)' :
            'linear-gradient(90deg, #00cc00, transparent)';
        trail2.style.boxShadow = '0 0 5px #00cc00';
        container.appendChild(trail2);
        
        setTimeout(() => trail2.remove(), 1000);
    }
}

// Animar colisión con dirección
function animateCollisionWithDirection(ball1, ball2, v1i, v2i, v1f, v2f) {
    // Crear animaciones dinámicas basadas en velocidades
    const duration = 2500;
    
    // Animación para ball1
    if (v1i !== 0) {
        const startPos1 = v1i > 0 ? 30 : 250;
        const collisionPos = 150;
        const endPos1 = v1f > 0 ? 280 : 20;
        
        ball1.style.transition = `left ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        ball1.style.left = endPos1 + 'px';
    }
    
    // Animación para ball2
    if (v2i !== 0 || v2f !== 0) {
        const startPos2 = v2i > 0 ? 30 : 200;
        const endPos2 = v2f > 0 ? 280 : 20;
        
        ball2.style.transition = `left ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        ball2.style.left = endPos2 + 'px';
    }
}

// Crear partículas rotacionales mejoradas
function createEnhancedRotationalParticles(container, torque, isClockwise) {
    const particleCount = Math.min(16, Math.max(6, Math.floor(Math.abs(torque) / 15)));
    const centerX = container.offsetWidth / 2;
    const centerY = container.offsetHeight / 2;
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.background = isClockwise ? '#00ff00' : '#ff6600';
            particle.style.boxShadow = isClockwise ? '0 0 8px #00ff00' : '0 0 8px #ff6600';
            particle.style.width = '6px';
            particle.style.height = '6px';
            
            const angle = (i * (360 / particleCount)) * Math.PI / 180;
            const radius = 50 + Math.random() * 30;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            // Animación rotacional direccional mejorada
            const rotationDegrees = isClockwise ? 180 : -180;
            const finalRadius = radius + (isClockwise ? 20 : -20);
            const finalX = centerX + Math.cos(angle + (rotationDegrees * Math.PI / 180)) * finalRadius;
            const finalY = centerY + Math.sin(angle + (rotationDegrees * Math.PI / 180)) * finalRadius;
            
            particle.style.transition = 'all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            setTimeout(() => {
                particle.style.left = finalX + 'px';
                particle.style.top = finalY + 'px';
                particle.style.opacity = '0';
            }, 100);
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1600);
        }, i * 30);
    }
}

// Inicializar la primera ley al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    showLaw(1);
    
    // Configurar eventos de clic para todas las animaciones
    for (let i = 1; i <= 5; i++) {
        setupAnimationControls(i);
    }
});