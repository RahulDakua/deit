const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let stream = null;

// OPEN CAMERA (USER ACTION REQUIRED FOR MOBILE)
async function startCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: "environment" }
      },
      audio: false
    });

    video.srcObject = stream;
    video.play();
  } catch (error) {
    alert("Camera permission denied or not supported");
    console.error(error);
  }
}

// CAPTURE IMAGE
function takePhoto() {
  if (!stream) {
    alert("Please open camera first");
    return;
  }

  canvas.style.display = "block";
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0);
}

// CALCULATE NUTRITION
function calculateNutrition() {
  const food = document.getElementById("foodSelect").value;
  const qty = document.getElementById("quantity").value;

  const data = foodData[food];
  const factor = qty / 100;

  document.getElementById("result").innerHTML = `
    🔥 Calories: ${(data.calories * factor).toFixed(1)} kcal<br>
    💪 Protein: ${(data.protein * factor).toFixed(1)} g<br>
    🍚 Carbs: ${(data.carbs * factor).toFixed(1)} g<br>
    🧈 Fat: ${(data.fat * factor).toFixed(1)} g
  `;
}
