const movieFile = document.getElementById("movieFile");
const preview = document.getElementById("videoPreview");

let videoURL = null;

movieFile.addEventListener("change", function() {

const file = this.files[0];

if (!file) return;

if (videoURL) {
URL.revokeObjectURL(videoURL);
}

videoURL = URL.createObjectURL(file);

preview.src = videoURL;
preview.hidden = false;

document.getElementById("fileName").innerText =
file.name;
});

document.getElementById("generateBtn")
.addEventListener("click", function() {

if (!movieFile.files.length) {
alert("အရင်ဆုံး Video ရွေးထည့်ပါ။");
return;
}

const settings = {
recapLength: document.getElementById("recapLength").value,
voice: document.getElementById("voice").value,
speed: document.getElementById("voiceSpeed").value,
language: document.getElementById("language").value,
fps: document.getElementById("fps").value,
resolution: document.getElementById("resolution").value,
ratio: document.getElementById("ratio").value,
platform: document.getElementById("platform").value
};

console.log(settings);

document.getElementById("status").innerText =
"Settings အားလုံး အသင့်ဖြစ်ပါပြီ။ AI Server ချိတ်ဆက်ရန် လိုအပ်ပါသည်။";
});