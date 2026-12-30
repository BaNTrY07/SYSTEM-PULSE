
const $ = id => document.getElementById(id);


// SYSTEM DATA

const system = {
    cpu: 38,
    gpu: 24,
    ram: 9.2,
    temp: 56,
    vram: 35
};


// HISTORY

const history = {
    cpu: [],
    gpu: [],
    ram: []
};


for (let i = 0; i < 70; i++) {

    history.cpu.push(35 + Math.random() * 15);
    history.gpu.push(20 + Math.random() * 15);
    history.ram.push(55 + Math.random() * 5);

}


// HELPERS

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}


// CLOCK

function updateClock() {

    const now = new Date();

    $("clock").textContent =
        now.toLocaleTimeString("en-GB", {
            hour12: false
        });

}

setInterval(updateClock, 1000);
updateClock();


// DATA SIMULATION

function updateSystem() {

    system.cpu = clamp(
        system.cpu + (Math.random() - 0.5) * 11,
        7,
        92
    );

    system.gpu = clamp(
        system.gpu + (Math.random() - 0.5) * 13,
        4,
        88
    );

    system.ram = clamp(
        system.ram + (Math.random() - 0.5) * 0.2,
        7.4,
        12.5
    );

    system.temp = clamp(
        42 + system.cpu * 0.37,
        43,
        85
    );

    system.vram = clamp(
        17 + system.gpu * 0.65,
        10,
        83
    );


    history.cpu.push(system.cpu);
    history.gpu.push(system.gpu);
    history.ram.push(system.ram / 16 * 100);


    Object.values(history).forEach(array => {

        if (array.length > 70) {
            array.shift();
        }

    });


    renderSystem();

}


// UPDATE INTERFACE

function renderSystem() {

    $("cpu").textContent = Math.round(system.cpu);
    $("gpu").textContent = Math.round(system.gpu);
    $("ram").textContent = system.ram.toFixed(1);
    $("temp").textContent = Math.round(system.temp);


    $("cpuPercent").textContent =
        Math.round(system.cpu) + "%";

    $("gpuPercent").textContent =
        Math.round(system.gpu) + "%";

    $("ramPercent").textContent =
        Math.round(system.ram / 16 * 100) + "%";

    $("vramPercent").textContent =
        Math.round(system.vram) + "%";


    $("cpuBar").style.width = system.cpu + "%";

    $("gpuBar").style.width = system.gpu + "%";

    $("ramBar").style.width =
        system.ram / 16 * 100 + "%";

    $("vramBar").style.width =
        system.vram + "%";


    const health = 99.2 -
        (system.cpu + system.gpu) / 100 * 0.9;

    $("health").textContent = health.toFixed(1);


    updateInsight();

    drawChart(
        "telemetryCanvas",
        [
            {
                data: history.cpu,
                color: "#c7ff6b"
            },
            {
                data: history.gpu,
                color: "#6ce9d5"
            },
            {
                data: history.ram,
                color: "#bb9cff"
            }
        ]
    );

}


// SYSTEM INSIGHT

function updateInsight() {

    let message;

    if (system.cpu > 75) {

        message =
            "Processor load is elevated. Additional computing resources are currently being used.";

    } else if (system.gpu > 70) {

        message =
            "Graphics activity is rising. Heavy rendering workload detected.";

    } else {

        message =
            "Your machine is operating in a balanced state. No unusual load pattern detected.";

    }

    $("insight").textContent = message;

}


// CANVAS CHART

function drawChart(canvasId, datasets) {

    const canvas = $(canvasId);

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext("2d");

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;


    // GRID

    for (let i = 0; i < 4; i++) {

        const y = height * i / 3;

        ctx.beginPath();

        ctx.moveTo(0, y);
        ctx.lineTo(width, y);

        ctx.strokeStyle = "#233238";
        ctx.lineWidth = 1;

        ctx.stroke();

    }


    // DATA LINES

    datasets.forEach(dataset => {

        const values = dataset.data;

        if (values.length < 2) return;

        ctx.beginPath();

        values.forEach((value, index) => {

            const x =
                index / (values.length - 1) * width;

            const y =
                height - 7 - value / 100 * (height - 14);

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }

        });

        ctx.strokeStyle = dataset.color;
        ctx.lineWidth = 1.7;

        ctx.stroke();

    });

}


// ANIMATED CORE

function animateCore() {

    const canvas = $("coreCanvas");

    const ctx = canvas.getContext("2d");

    let width;
    let height;
    let dpr;

    let time = 0;


    function resize() {

        const rect = canvas.getBoundingClientRect();

        dpr = window.devicePixelRatio || 1;

        width = rect.width;
        height = rect.height;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    }


    window.addEventListener("resize", resize);

    resize();


    function render() {

        time += 0.006;

        ctx.clearRect(0, 0, width, height);


        const centerX = width / 2;
        const centerY = height / 2 - 5;

        const radius = Math.min(width * 0.19, 145);


        // ORBIT RINGS

        for (let i = 0; i < 5; i++) {

            ctx.beginPath();

            ctx.ellipse(
                centerX,
                centerY,
                radius * (1 + i * 0.28),
                radius * (0.34 + i * 0.13),
                -0.18,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                `rgba(151,207,159,${0.12 - i * 0.017})`;

            ctx.lineWidth = 1;

            ctx.stroke();

        }


        // PARTICLES

        for (let i = 0; i < 95; i++) {

            const angle =
                i / 95 * Math.PI * 2 +
                time * (i % 2 ? 1 : -0.65);

            const r =
                radius * (0.7 + (i % 11) * 0.055);

            const x = centerX + Math.cos(angle) * r;

            const y = centerY + Math.sin(angle) * r * 0.55;


            ctx.beginPath();

            ctx.arc(
                x,
                y,
                i % 9 === 0 ? 1.7 : 0.7,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                i % 7 === 0
                    ? "rgba(199,255,107,0.8)"
                    : "rgba(143,190,160,0.25)";

            ctx.fill();

        }


        // ENERGY SPHERE

        const gradient = ctx.createRadialGradient(
            centerX - radius * 0.08,
            centerY - radius * 0.1,
            2,
            centerX,
            centerY,
            radius * 0.72
        );

        gradient.addColorStop(0, "rgba(205,255,180,0.9)");
        gradient.addColorStop(0.13, "rgba(108,233,213,0.42)");
        gradient.addColorStop(0.48, "rgba(39,114,88,0.22)");
        gradient.addColorStop(1, "rgba(8,17,17,0)");


        ctx.beginPath();

        ctx.arc(
            centerX,
            centerY,
            radius * 0.72,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = gradient;

        ctx.fill();


        // ROTATING ORBITAL STRUCTURES

        ctx.save();

        ctx.translate(centerX, centerY);

        ctx.rotate(time * 0.4);


        for (let i = 0; i < 3; i++) {

            ctx.beginPath();

            ctx.ellipse(
                0,
                0,
                radius * (0.48 + i * 0.11),
                radius * (0.2 + i * 0.06),
                i * Math.PI / 3,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                `rgba(199,255,107,${0.55 - i * 0.12})`;

            ctx.lineWidth = 1.2;

            ctx.stroke();

        }

        ctx.restore();


        // CORE CENTER

        ctx.beginPath();

        ctx.arc(
            centerX,
            centerY,
            radius * 0.17,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#c7ff6b";

        ctx.shadowColor = "#c7ff6b";
        ctx.shadowBlur = 32;

        ctx.fill();

        ctx.shadowBlur = 0;


        // SCANNER

        ctx.beginPath();

        ctx.arc(
            centerX,
            centerY,
            radius * 0.85,
            time * 2,
            time * 2 + 1.15
        );

        ctx.strokeStyle = "rgba(108,233,213,0.7)";
        ctx.lineWidth = 2;

        ctx.stroke();


        requestAnimationFrame(render);

    }

    render();

}


// COMMAND PALETTE

function openCommand() {

    $("commandOverlay").classList.add("open");

    $("commandInput").focus();

}

function closeCommand() {

    $("commandOverlay").classList.remove("open");

}


$("commandButton").addEventListener("click", openCommand);

$("closeCommand").addEventListener("click", closeCommand);


document.addEventListener("keydown", event => {

    if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
    ) {

        event.preventDefault();

        openCommand();

    }

    if (event.key === "Escape") {
        closeCommand();
    }

});


$("commandOverlay").addEventListener("click", event => {

    if (event.target === $("commandOverlay")) {
        closeCommand();
    }

});


// NAVIGATION

document.querySelectorAll(".nav-btn[data-page]").forEach(button => {

    button.addEventListener("click", () => {

        const pageName = button.dataset.page;

        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });

        const selectedPage = $(pageName);

        if (selectedPage) {
            selectedPage.classList.add("active");
        }

        document.querySelectorAll(".nav-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        if (pageName === "telemetry") {

            drawChart(
                "detailCanvas",
                [
                    {
                        data: history.cpu,
                        color: "#c7ff6b"
                    },
                    {
                        data: history.gpu,
                        color: "#6ce9d5"
                    }
                ]
            );

        }

    });

});


// INITIALIZATION

animateCore();

renderSystem();

setInterval(updateSystem, 1800);
