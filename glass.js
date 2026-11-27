var onbox = document.getElementById("onbox");
var Blurbox = document.getElementById("blurbox");
var glowbox = document.getElementById("Glowbox");
var blurvalue = document.getElemenyById("blurvalue");
var glowvalue = document.getElementById("glowvalue");

chrome.storage.local.get({ on: true, blur: 40, glow: 80}, function (data) {
    onbox.checked = data.on;
    Blurbox.value = data.blur;
    glowbox.value = data.glow;
    blurvalue.textContent = data.blur;
    glowvalue.textContent = data.glow;
    
});

onbox.addEventListener("change", function() {
    chrome.storage.local.set({ on: onbox.checked });
});

Blurbox.addEventListener("input", function() {
    blurvalue.textContent = Blurbox.value;
    chrome.storage.local.set({ blur: Number(Blurbox.value)});
});

glowbox.addEventListener("input", function() {
    glowvalue.textContent = glowbox.value;
    chrome.storage.local.set({ glow: Number(glowbox.value)});
})