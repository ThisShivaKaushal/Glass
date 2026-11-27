var onbox = document.getElementById("onbox");
var Blurbox = document.getElementById("blurbox");
var glowbox = document.getElementById("Glowbox");

chrome.storage.local.get({ on: true, blur: 40, glow: 80}, function (data) {
    onbox.checked = data.on;
    Blurbox.value = data.blur;
    glowbox.value = data.glow;
    
});

onbox.addEventListener("change", function() {
    chrome.storage.local.set({ on: onbox.checked });
});

Blurbox.addEventListener("input", function() {
    chrome.storage.local.set({ blur: Number(Blurbox.value)});
});

glowbox.addEventListener("input", function() {
    chrome.storage.local.set({ glow: Number(glowbox.value)});
})