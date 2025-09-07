// Hacker Simulation Script
// This is a harmless prank simulation - no actual data is being collected

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const terminal = document.getElementById('terminal');
    const warningBox = document.getElementById('warning-box');
    const panicButton = document.getElementById('panic-button');
    const progressBar = document.getElementById('progress-bar');
    
    // Sound effects
    const typingSound = document.getElementById('typing-sound');
    const alertSound = document.getElementById('alert-sound');
    
    // Terminal lines
    const connectionLine = document.getElementById('connection-line');
    const scanLine = document.getElementById('scan-line');
    const systemInfoLine = document.getElementById('system-info');
    const browserDataLine = document.getElementById('browser-data');
    const bypassLine = document.getElementById('bypass-line');
    const webcamLine = document.getElementById('webcam-line');
    const completeLine = document.getElementById('complete-line');
    
    // Random data generators
    const randomIP = () => `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    const randomMac = () => Array.from({length: 6}, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':');
    const randomPort = () => Math.floor(Math.random() * 65535);
    const randomPercent = () => Math.floor(Math.random() * 100);
    
    // Typewriter effect with sound
    async function typeWriter(element, text, speed = 10, playSound = true) {
        return new Promise(resolve => {
            let i = 0;
            element.textContent = '';
            
            function type() {
                if (i < text.length) {
                    if (playSound && i % 2 === 0) {
                        typingSound.currentTime = 0;
                        typingSound.play().catch(e => console.log('Audio play failed:', e));
                    }
                    
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    resolve();
                }
            }
            
            type();
        });
    }
    
    // Show warning box with animation
    function showWarning() {
        warningBox.style.display = 'block';
        alertSound.play().catch(e => console.log('Alert sound failed:', e));
        
        // Make the warning box shake
        warningBox.style.animation = 'shake 0.5s';
        setTimeout(() => {
            warningBox.style.animation = '';
        }, 500);
    }
    
    // Update progress bar
    function updateProgress(percent) {
        progressBar.style.width = `${percent}%`;
        progressBar.setAttribute('data-progress', `${percent}%`);
    }
    
    // Main simulation sequence
    async function startSimulation() {
        try {
            // Initial connection
            await typeWriter(connectionLine, `[CONNECTED] Secure connection established to C2 server [${randomIP()}:${randomPort()}]`);
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // Network scan
            await typeWriter(scanLine, `[SCANNING] Local network scan initiated...`);
            await new Promise(resolve => setTimeout(resolve, 1500));
            await typeWriter(scanLine, `[SCAN COMPLETE] Found ${Math.floor(Math.random() * 50) + 10} devices on network`, 5);
            
            // System info extraction
            await typeWriter(systemInfoLine, `[EXTRACTING] System information...`);
            await new Promise(resolve => setTimeout(resolve, 1200));
            await typeWriter(systemInfoLine, `[INFO] OS: Windows 10 Pro | CPU: ${Math.floor(Math.random() * 8) + 4} cores | RAM: ${Math.floor(Math.random() * 16) + 8}GB`, 5);
            
            // Browser data
            await typeWriter(browserDataLine, `[ANALYZING] Browser data...`);
            await new Promise(resolve => setTimeout(resolve, 1000));
            await typeWriter(browserDataLine, `[DATA] Browser: ${navigator.userAgent.split(' ')[0].split('/')[0]} | ${Math.floor(Math.random() * 50) + 10} cookies found`, 5);
            
            // Bypass security
            await typeWriter(bypassLine, `[BYPASSING] Security protocols...`);
            for (let i = 0; i <= 3; i++) {
                await new Promise(resolve => setTimeout(resolve, 300));
                await typeWriter(bypassLine, `[BYPASSING] Security protocols${'.'.repeat(i + 1)}`, 0, false);
            }
            await typeWriter(bypassLine, `[SUCCESS] Security bypassed!`, 10);
            
            // Webcam access
            await typeWriter(webcamLine, `[ACCESSING] Webcam feed...`);
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show warning box when accessing webcam
            showWarning();
            
            // Simulate webcam access
            await typeWriter(webcamLine, `[SUCCESS] Webcam feed accessed! [200 OK]`, 10);
            
            // Data download with progress bar
            const totalFiles = Math.floor(Math.random() * 50) + 50;
            let downloaded = 0;
            
            for (let i = 0; i <= 100; i += 5) {
                updateProgress(i);
                downloaded = Math.floor((i / 100) * totalFiles);
                await new Promise(resolve => setTimeout(resolve, 100));
            }
            
            // Final message
            await typeWriter(completeLine, `[MISSION COMPLETE] ${totalFiles} files (${(Math.random() * 2 + 1).toFixed(1)} GB) downloaded successfully!`, 5);
            
        } catch (error) {
            console.error('Simulation error:', error);
        }
    }
    
    // Panic button handler
    panicButton.addEventListener('click', () => {
        // Create a fake blue screen
        const blueScreen = document.createElement('div');
        blueScreen.style.position = 'fixed';
        blueScreen.style.top = '0';
        blueScreen.style.left = '0';
        blueScreen.style.width = '100vw';
        blueScreen.style.height = '100vh';
        blueScreen.style.backgroundColor = '#0078d7';
        blueScreen.style.color = 'white';
        blueScreen.style.display = 'flex';
        blueScreen.style.flexDirection = 'column';
        blueScreen.style.justifyContent = 'center';
        blueScreen.style.alignItems = 'center';
        blueScreen.style.zIndex = '9999';
        blueScreen.style.padding = '20px';
        blueScreen.style.textAlign = 'center';
        blueScreen.style.fontFamily = 'Consolas, monospace';
        blueScreen.style.fontSize = '20px';
        blueScreen.style.lineHeight = '1.5';
        blueScreen.innerHTML = `
            <div style="font-size: 48px; margin-bottom: 20px;">:(</div>
            <div>Your PC ran into a problem and needs to restart.</div>
            <div>We're just collecting some error info, and then we'll restart for you.</div>
            <div style="margin-top: 30px; font-size: 14px;">${Math.floor(Math.random() * 100)}% complete</div>
        `;
        
        document.body.appendChild(blueScreen);
        
        // Reset after a delay
        setTimeout(() => {
            document.body.removeChild(blueScreen);
            // Show a fake restart message
            const restartMsg = document.createElement('div');
            restartMsg.textContent = 'Just kidding! This is a harmless prank. 😄';
            restartMsg.style.position = 'fixed';
            restartMsg.style.top = '50%';
            restartMsg.style.left = '50%';
            restartMsg.style.transform = 'translate(-50%, -50%)';
            restartMsg.style.color = '#0f0';
            restartMsg.style.fontSize = '24px';
            restartMsg.style.zIndex = '10000';
            document.body.appendChild(restartMsg);
            
            // Remove the message after 3 seconds
            setTimeout(() => {
                document.body.removeChild(restartMsg);
            }, 3000);
        }, 3000);
    });
    
    // Start the simulation after a short delay
    setTimeout(startSimulation, 1000);
    
    // Prevent context menu
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
});
