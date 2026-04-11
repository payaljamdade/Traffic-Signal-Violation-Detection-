// LOGIN LOGIC
function doLogin() {
    let user = document.getElementById('Rahul Patil", "Amit Shinde", "Sneha Deshmukh", "Priya Pawar", "Vijay More", "Anjali Joshi", "Suresh Kulkarni", "Deepak Vichare", "Sunita Rao", "Kiran Man').value;
    let pass = document.getElementById('pass').value;
    if(user === "Traffic signal" && pass === "PRN") {
        document.getElementById('login-overlay').style.display = 'none';
        startSignal();
    } else {
        document.getElementById('error-msg').style.display = "block";
    }
}// Navin Dynamic Data sathi function
function generateInitialData() {
    const names = ["Rahul Patil", "Amit Shinde", "Sneha Deshmukh", "Priya Pawar", "Vijay More", "Anjali Joshi", "Suresh Kulkarni", "Deepak Vichare", "Sunita Rao", "Kiran Mane"];
    const plates = ["MH-12-RT-4455", "MH-14-AB-1020", "MH-01-XX-9988", "MH-43-MM-1122", "MH-09-PQ-5566", "MH-12-AS-1122"];
    const violations = ["No Helmet", "Red Light Jump", "Over Speeding", "Wrong Way", "Triple Seat"];
    
    let vehicleRows = "";
    let challanRows = "";

    // 30-35 entries generate karne
    for (let i = 0; i < 35; i++) {
        let randomName = names[Math.floor(Math.random() * names.length)];
        let randomPlate = plates[Math.floor(Math.random() * plates.length)] + "-" + (1000 + i);
        let randomViolation = violations[Math.floor(Math.random() * violations.length)];
        let randomDate = new Date().toLocaleDateString();
        let randomTime = Math.floor(Math.random() * 24) + ":" + Math.floor(Math.random() * 60);

        // Vehicle Records Table
        vehicleRows += `<tr><td>${randomName}</td><td>${randomPlate}</td><td>Car/Bike</td></tr>`;
        
        // Challan Table (With Date & Time)
        challanRows += `<tr>
            <td><b>${randomPlate}</b><br><small>${randomDate} | ${randomTime}</small></td>
            <td>${randomViolation}</td>
            <td class="text-danger">$150</td>
        </tr>`;
    }

    document.getElementById('vehicle-rows').innerHTML = vehicleRows;
    document.getElementById('challan-data').innerHTML = challanRows;
}

// Ha function doLogin() madhe call kar
function doLogin() {
    let user = document.getElementById('username').value;
    let pass = document.getElementById('pass').value;
    if(user === "Traffic signal" && pass === "PRN254 N0t brea@k Tr@ffic rules") {
        document.getElementById('login-overlay').style.display = 'none';
        generateInitialData(); // <--- Ithe call kara
        startSignal();
    } else {
        document.getElementById('error-msg').style.display = "block";
    }
}

// SIGNAL LOGIC
let sigInterval;
function startSignal() {
    const r = document.getElementById('red'), y = document.getElementById('yellow'), g = document.getElementById('green'), st = document.getElementById('status-text');
    let i = 0; if(sigInterval) clearInterval(sigInterval);
    sigInterval = setInterval(() => {
        r.className = 'light'; y.className = 'light'; g.className = 'light';
        if (i % 3 === 0) { r.classList.add('red-on'); st.innerText = "STOP"; st.style.color = "#ff3131"; }
        else if (i % 3 === 1) { y.classList.add('yellow-on'); st.innerText = "WAIT"; st.style.color = "#ffcc00"; }
        else { g.classList.add('green-on'); st.innerText = "GO"; st.style.color = "#39ff14"; }
        i++;
        
        // Random Stats Update
        let cpu = Math.floor(Math.random() * 20) + 40;
        document.getElementById('cpu-val').innerText = cpu + "%";
        document.getElementById('cpu-bar').style.width = cpu + "%";
        document.getElementById('count-veh').innerText = parseInt(document.getElementById('count-veh').innerText) + Math.floor(Math.random()*2);
    }, 2000); 
}

// NAVIGATION
function openMenu() {
    document.getElementById('signal-view').style.display = 'none'; 
    document.getElementById('info-card').style.display = 'block'; 
    document.getElementById('main-menu').style.display = 'block';
    document.getElementById('corner-nav').style.display = 'flex';
    document.getElementById('back-btn').style.display = 'none';
    document.querySelectorAll('.page-view').forEach(p => p.style.display = 'none');
    document.getElementById('scan-line').style.display = 'none';
}

function showSection(type) {
    openMenu();
    document.getElementById('main-menu').style.display = 'none';
    if(type === 'video') {
        document.getElementById('live-view').style.display = 'block';
        document.getElementById('scan-line').style.display = 'block';
    }
    if(type === 'sos') document.getElementById('sos-view').style.display = 'block';
    if(type === 'settings') document.getElementById('settings-view').style.display = 'block';
}

function openPage(id) {
    document.getElementById('main-menu').style.display = 'none';
    document.querySelectorAll('.page-view').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    document.getElementById('back-btn').style.display = 'block';
}

function goHome() {
    document.getElementById('info-card').style.display = 'none'; 
    document.getElementById('signal-view').style.display = 'block';
    if (!sigInterval) startSignal();
}

// EMERGENCY LOGIC
function triggerEmergency(type) {
    alert("ALERT: " + type + " Priority Access Granted!");
    activateGreenWave();
}

function activateGreenWave() {
    clearInterval(sigInterval);
    sigInterval = null; 
    goHome();
    const r = document.getElementById('red'), y = document.getElementById('yellow'), g = document.getElementById('green'), st = document.getElementById('status-text');
    r.className = 'light red-on'; 
    y.className = 'light';
    g.className = 'light green-on'; 
    st.innerText = "EMERGENCY PASS";
    st.style.color = "#39ff14";
}

// SIMULATION
function startSimulation() {
    if(window.simStarted) return;
    window.simStarted = true;
    setInterval(() => {
        const vehs = ["MH-12-RT-4455", "DL-04-AB-1020", "KA-01-XX-9988", "GJ-05-MM-1122"];
        const res = ["No Helmet", "Red Light Jump", "Over Speeding", "Wrong Way"];
        let r = Math.floor(Math.random()*4);
        let row = `<tr><td><b class='text-danger'>${vehs[r]}</b></td><td>${res[r]}</td><td>$150</td></tr>`;
        document.getElementById('challan-data').insertAdjacentHTML('afterbegin', row);
        let log = `<div>[${new Date().toLocaleTimeString()}] Violation Detected: ${vehs[r]}</div>`;
        document.getElementById('log-container').insertAdjacentHTML('afterbegin', log);
        document.getElementById('count-violation').innerText = parseInt(document.getElementById('count-violation').innerText) + 1;
    }, 8000);
}