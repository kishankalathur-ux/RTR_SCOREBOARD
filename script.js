// Start phone camera
async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" }, // back camera
      audio: false
    });
    document.getElementById("camera").srcObject = stream;
  } catch (e) {
    alert("Camera access failed. Check permissions.");
  }
}

startCamera();

// Button actions
function log(msg) {
  console.log(msg);
}

document.getElementById("extraA").onclick = () => log("+1 Extra A");
document.getElementById("dropA").onclick = () => log("Drop A");
document.getElementById("extraB").onclick = () => log("+1 Extra B");
document.getElementById("dropB").onclick = () => log("Drop B");
document.getElementById("broadcast").onclick = () => log("Broadcast");
document.getElementById("timeout").onclick = () => log("Timeout");
document.getElementById("catch").onclick = () => log("Catch");
