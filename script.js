// ตั้งรหัสผ่านที่นี่
const CORRECT_CODE = "160648"; 
let currentCode = "";
const isPreviewMode = new URLSearchParams(window.location.search).get('preview') === '1';

if (isPreviewMode) {
    document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('passcode-screen')?.classList.add('hidden');
        document.getElementById('heart-screen')?.classList.add('hidden');
        document.getElementById('envelope-screen')?.classList.add('hidden');
        document.getElementById('bouquet-screen')?.classList.add('hidden');
        const mainScreen = document.getElementById('main-screen');
        mainScreen?.classList.remove('hidden');
        mainScreen?.style.removeProperty('opacity');
        mainScreen?.style.removeProperty('transform');
    });
}

// ฟังก์ชันระบบล็อกรหัส
function pressKey(num) {
    if (currentCode.length < 6) {
        currentCode += num;
        document.getElementById(`dot-${currentCode.length - 1}`).classList.add('active');
        
        if (currentCode.length === 6) {
            setTimeout(() => {
                if (currentCode === CORRECT_CODE) {
                    triggerFlowerTransition();
                } else {
                    alert("รหัสผ่านไม่ถูกต้อง ลองใหม่อีกครั้งนะเบ๊บ! 💕");
                    clearKeys();
                }
            }, 200);
        }
    }
}

function deleteKey() {
    if (currentCode.length > 0) {
        document.getElementById(`dot-${currentCode.length - 1}`).classList.remove('active');
        currentCode = currentCode.slice(0, -1);
    }
}

function clearKeys() {
    currentCode = "";
    for (let i = 0; i < 6; i++) {
        document.getElementById(`dot-${i}`).classList.remove('active');
    }
}

function triggerFlowerTransition() {
    const curtain = document.getElementById('flower-curtain');
    curtain.style.display = 'flex';
    curtain.classList.remove('opening');
    void curtain.offsetWidth; // Force browser reflow
    curtain.classList.add('closed');
    
    // Switch screen underneath when curtains meet (1.2s - 1.4s transition)
    setTimeout(() => {
        // Trigger center burst animation
        triggerFlowerBurst();
        
        document.getElementById('passcode-screen').classList.add('hidden');
        document.getElementById('heart-screen').classList.remove('hidden');
        document.getElementById('main-screen').classList.add('hidden');
        
        // Open curtains back up
        setTimeout(() => {
            curtain.classList.remove('closed');
            curtain.classList.add('opening');
            
            // Spawn falling petals as curtains pull away
            spawnPetals();
            
            // Hide element after curtain transition completes
            setTimeout(() => {
                curtain.style.display = 'none';
                curtain.classList.remove('opening');
            }, 1200);
        }, 400); // 400ms delay at full closure for the burst animation to feel punchy
    }, 1200);
}

function triggerFlowerBurst() {
    const container = document.body;
    const symbols = ['🌸', '🌹', '💖', '✨', '💕', '🌷'];
    const count = 30;
    
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < count; i++) {
        const element = document.createElement('div');
        element.classList.add('burst-element');
        element.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        
        element.style.left = `${centerX}px`;
        element.style.top = `${centerY}px`;
        element.style.fontSize = `${Math.random() * 20 + 20}px`;
        
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 150 + 100;
        const destX = Math.cos(angle) * distance;
        const destY = Math.sin(angle) * distance;
        
        element.style.setProperty('--dest-x', `${destX}px`);
        element.style.setProperty('--dest-y', `${destY}px`);
        
        const duration = Math.random() * 0.8 + 0.6;
        element.style.animation = `burstOut ${duration}s cubic-bezier(0.1, 0.8, 0.3, 1) forwards`;
        
        container.appendChild(element);
        
        setTimeout(() => {
            element.remove();
        }, duration * 1000);
    }
}

function spawnPetals() {
    const container = document.body;
    const colors = ['#ffccd5', '#ffb3c1', '#ff8fa3', '#ff4d6d', '#c9184a'];
    
    for (let i = 0; i < 20; i++) {
        const petal = document.createElement('div');
        petal.classList.add('floating-petal');
        
        const size = Math.random() * 15 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.top = `-20px`;
        petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        petal.style.opacity = Math.random() * 0.6 + 0.4;
        
        const duration = Math.random() * 3 + 2.5;
        const delay = Math.random() * 0.5;
        petal.style.animation = `floatDown ${duration}s linear ${delay}s forwards`;
        
        container.appendChild(petal);
        
        setTimeout(() => {
            petal.remove();
        }, (duration + delay) * 1000);
    }
}

// เปิดหน้าซองจดหมาย (จาก heart-screen)
function openEnvelope() {
    const heartScreen = document.getElementById('heart-screen');
    const envelopeScreen = document.getElementById('envelope-screen');

    // Fade out heart screen
    heartScreen.style.transition = 'opacity 0.5s ease';
    heartScreen.style.opacity = '0';

    setTimeout(() => {
        heartScreen.classList.add('hidden');
        heartScreen.style.opacity = '';
        heartScreen.style.transition = '';
        envelopeScreen.classList.remove('hidden');
        envelopeScreen.style.opacity = '0';

        // Fade in envelope screen
        setTimeout(() => {
            envelopeScreen.style.transition = 'opacity 0.5s ease';
            envelopeScreen.style.opacity = '1';
            setTimeout(() => {
                envelopeScreen.style.transition = '';
            }, 500);
        }, 30);
    }, 500);
}


let bouquetSparkleInterval = null;

// เปิดซองและไปหน้าแสดงช่อดอกไม้
function openGift() {
    const envelopeImg = document.getElementById('envelope-img');
    if (!envelopeImg || envelopeImg.classList.contains('opening')) return;

    envelopeImg.classList.add('opening');

    setTimeout(() => {
        document.getElementById('envelope-screen').classList.add('hidden');
        document.getElementById('bouquet-screen').classList.remove('hidden');
        
        // เริ่มเอฟเฟกต์ประกายไฟ/ระยิบระยับลอยรอบช่อดอกไม้
        startBouquetSparkles();
    }, 650);
}

// เลื่อนจากหน้าช่อดอกไม้ไปหน้าจดหมายหลัก
function showMainLetter() {
    const bouquetScreen = document.getElementById('bouquet-screen');
    const mainScreen = document.getElementById('main-screen');
    
    // ล้าง Interval ของประกายวิบวับ
    if (bouquetSparkleInterval) {
        clearInterval(bouquetSparkleInterval);
        bouquetSparkleInterval = null;
    }
    
    // ค่อยๆ จางและขยายหน้าช่อดอกไม้ขึ้นเล็กน้อย
    bouquetScreen.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    bouquetScreen.style.opacity = '0';
    bouquetScreen.style.transform = 'scale(1.05)';
    
    setTimeout(() => {
        bouquetScreen.classList.add('hidden');
        // รีเซ็ตค่า style เพื่อการใช้งานครั้งต่อไป
        bouquetScreen.style.opacity = '';
        bouquetScreen.style.transform = '';
        bouquetScreen.style.transition = '';
        
        mainScreen.classList.remove('hidden');
        mainScreen.style.opacity = '0';
        mainScreen.style.transform = 'scale(0.95)';
        
        // ค่อยๆ เฟดหน้าจอจดหมายหลักเข้ามา
        setTimeout(() => {
            mainScreen.style.transition = 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out';
            mainScreen.style.opacity = '1';
            mainScreen.style.transform = 'scale(1)';
            initScratchCards();
            setTimeout(() => {
                mainScreen.style.transition = '';
            }, 800);
        }, 30);
    }, 600);
}

// สร้างเอฟเฟกต์ประกายวิบวับรอบช่อดอกไม้
function startBouquetSparkles() {
    const container = document.getElementById('sparkles-container');
    if (!container) return;
    
    if (bouquetSparkleInterval) clearInterval(bouquetSparkleInterval);
    
    const colors = ['#ffe5ec', '#ffc2d1', '#ffb3c1', '#ff8fa3', '#ff758f', '#ff4d6d', '#ffffff', '#ffd166'];
    const emojis = ['✨', '💖', '🌸', '💕', '✨', '🌸', '✨'];
    
    bouquetSparkleInterval = setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        
        // สุ่มเลือกระหว่าง Emoji หรือวงกลมสีสันหวานๆ
        const isEmoji = Math.random() > 0.4;
        if (isEmoji) {
            sparkle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            sparkle.style.fontSize = `${Math.random() * 14 + 10}px`;
            sparkle.style.color = '#fff';
            sparkle.style.textShadow = '0 0 5px rgba(255, 77, 109, 0.6)';
        } else {
            const size = Math.random() * 8 + 4;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;
            sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            sparkle.style.borderRadius = '50%';
            sparkle.style.boxShadow = `0 0 8px ${sparkle.style.backgroundColor}`;
        }
        
        // จุดเริ่มต้นสปอนตัวประกาย (สุ่มบริเวณช่วงกลาง-ล่างของช่อดอกไม้)
        const leftPercent = Math.random() * 50 + 25; // 25% - 75%
        const topPercent = Math.random() * 40 + 35;  // 35% - 75%
        
        sparkle.style.left = `${leftPercent}%`;
        sparkle.style.top = `${topPercent}%`;
        
        // ทิศทางการลอยตัวขึ้นไปและกระจายออก
        const angle = Math.random() * Math.PI * 2;
        const dist1 = Math.random() * 40 + 20;
        const dist2 = Math.random() * 80 + 60;
        
        const dx1 = Math.cos(angle) * dist1;
        const dy1 = Math.sin(angle) * dist1 - 20;
        const dx2 = Math.cos(angle) * dist2;
        const dy2 = Math.sin(angle) * dist2 - 120;
        
        sparkle.style.setProperty('--dx1', `${dx1}px`);
        sparkle.style.setProperty('--dy1', `${dy1}px`);
        sparkle.style.setProperty('--dx2', `${dx2}px`);
        sparkle.style.setProperty('--dy2', `${dy2}px`);
        
        const duration = Math.random() * 1.5 + 1.5;
        sparkle.style.setProperty('--duration', `${duration}s`);
        
        container.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, duration * 1000);
        
    }, 150);
}



// ฟังก์ชันระบบการ์ดขูด (Scratch Card)
function initScratchCards() {
    const canvases = document.querySelectorAll('.scratch-canvas');
    canvases.forEach(canvas => {
        const ctx = canvas.getContext('2d');
        const container = canvas.parentElement;
        
        // ตั้งค่าขนาดกําหนดตามจริง
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;

        // สร้างชั้นสีเงินสำหรับขูด (เขียนข้อความกำกับไว้)
        ctx.fillStyle = '#b0b0b0';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Mitr';
        ctx.textAlign = 'center';
        ctx.fillText('Scratch Me! 🔍', canvas.width / 2, canvas.height / 2 + 5);

        let isDrawing = false;

        function scratch(e) {
            if (!isDrawing) return;
            const rect = canvas.getBoundingClientRect();
            // รองรับทั้งเมาส์และทัชสกรีนมือถือ
            const x = (e.clientX || e.touches[0].clientX) - rect.left;
            const y = (e.clientY || e.touches[0].clientY) - rect.top;

            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 25, 0, Math.PI * 2);
            ctx.fill();
        }

        canvas.addEventListener('mousedown', () => isDrawing = true);
        canvas.addEventListener('touchstart', () => isDrawing = true);
        window.addEventListener('mouseup', () => isDrawing = false);
        window.addEventListener('touchend', () => isDrawing = false);
        canvas.addEventListener('mousemove', scratch);
        canvas.addEventListener('touchmove', scratch);
    });
}

// ฟังก์ชันพลิกการ์ด 3D (หน้า-หลัง)
function flipCard() {
    const card = document.getElementById('card-3d');
    if (card) {
        card.classList.toggle('flipped');
    }
}

// ฟังก์ชันปิดกล่องจดหมายทับหลัง เพื่อเล่นตัวการ์ดขูดและดูคลิป
function closeLetterOverlay(event) {
    if (event) event.stopPropagation(); // ป้องกันการเกิด Event Bubbling ไปยังการคลิกการ์ดซ้ำ
    
    const overlay = document.getElementById('letter-overlay');
    if (overlay) {
        overlay.classList.add('hidden');
    }
}
let player;
let playing = false;

function onYouTubeIframeAPIReady(){

    player = new YT.Player('player',{

        height:'0',
        width:'0',

        videoId:'51JSBq_EZUs',

        playerVars:{
            autoplay:0,
            controls:0,
            modestbranding:1
        }

    });

}

function toggleMusic(){

    if(!playing){

        player.playVideo();

        document.getElementById("playBtn").innerHTML="❚❚";

        playing=true;

    }else{

        player.pauseVideo();

        document.getElementById("playBtn").innerHTML="▶";

        playing=false;

    }

}