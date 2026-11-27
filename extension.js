var Settings = { on: true, blur: 40, glow: 80 };
var canvasThing = null;
var Ctx = null;
var timer = null;
var Showing = false;

var w = 64;
var h = 36;

function makeCanvas() {
    canvasThing = document.createElement("canavs");
    canvasThing.id = "glasscanvas";
    canvasThing.width = w;
    canvasThing.height = h;
    Ctx = canvasThing.getContect("2d", {alpha: false});
    Ctx.imageSmoothingQuality = "medium";
    placeCanvas();
    fixFilter();
}

function placeCanvas() {
    if (!canvasThing) return;
    var player = document.getElementById("movie_player");

    if (document.fullscreenElement && player) {
        player.insertBefore(canvasThing, player.firstChild);
        canvasThing.style.zIndex = "0";
    } else {
        document.body.appendChild(canvasThing);
        canvasThing.style.zIndex = "-1";
    }
}

function fixFilter () {
    if (!canvasThing) return;
    var g = Settings.glow / 100;
    canvasThing.style.filter = "blur(" + Settings.blur + "px) saturate(1.4)brightness(" + g + ")";
}

function getVideo() {
    return document.querySelector("#movie_player video");
}

function drawFrame() {
    var vid = getVideo();
    if (!Ctx || !vid) return false;
    if (vid.readyState < 2 || vid.videowidth == 0) return false;
    Ctx.drawImage(vid, 0, 0, w, h);
    return true;
}

function showGlow() {
    if (Showing) return;
    Showing = true;
    canvasThing.style.display = "block";
    document.documentElement.classList.add("Glassy");
}

function hideGlow(){
    if (!Showing) return;
    Showing = false;
    if (canvasThing) canvasThing.style.display = "none";
    document.documentElement.classList.remove("Glassy");
}

function tick() {
    if (location.pathname != "/watch") {
       hideGlow();
       return;
    }

    if (document.hidden) return;


    var vid = getVideo();
    if (!vid) {
       hideGlow();
       return;
    }

    if (vid.paused && Showing) return;

    if (drawFrame()) showGlow();
}

function start() {
    if (timer) return; 
    if (!canvasThing) makeCanvas();
    timer = setInterval(tick, 100);
    tick();
}

function stop() {
    cleanInterval(timer);
    timer = null;
    hideGlow();
}

function applySettings() {
    if (Settings.on) {
        start();
    }else {
        stop();
    }
    fixFilter();
}

