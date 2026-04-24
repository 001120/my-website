// 1. 鼠標跟蹤 + 視覺顫抖效果
document.addEventListener('mousemove', (e) => {
    // 基礎偏移
    const moveX = (window.innerWidth / 2 - e.clientX) / 40;
    const moveY = (window.innerHeight / 2 - e.clientY) / 40;
    
    // 輕微隨機抖動 (理智值下降感)
    const jitterX = (Math.random() - 0.5) * 1.5;
    const jitterY = (Math.random() - 0.5) * 1.5;

    const container = document.querySelector('.main-wrapper');
    if (container) {
        container.style.transform = `rotateY(${moveX + jitterX}deg) rotateX(${-moveY + jitterY}deg)`;
    }
});

// 2. 切換氛圍效果
function changeVibe() {
    const body = document.body;
    
    // 視覺衝擊閃爍
    body.style.filter = "invert(1) contrast(2) hue-rotate(180deg)";
    
    setTimeout(() => {
        body.style.filter = "none";
        
        // 隨機切換主色調
        const vibes = ['#00ffcc', '#ff0055', '#7000ff', '#00ff66', '#f0f0f0'];
        const randomVibe = vibes[Math.floor(Math.random() * vibes.length)];
        
        // 同時更新兩種變數名稱，確保 CSS 都能抓到
        document.documentElement.style.setProperty('--accent', randomVibe);
        document.documentElement.style.setProperty('--accent-color', randomVibe);
        
        console.log("Vibe 能量場已切換至: " + randomVibe);
    }, 150);
}
// 在原有的 script.js 底部加入
const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        // 滑過時讓背景符文閃爍一下
        document.querySelector('.rune-bg').style.opacity = "0.5";
    });
    
    item.addEventListener('mouseleave', () => {
        document.querySelector('.rune-bg').style.opacity = "0.2";
    });
});