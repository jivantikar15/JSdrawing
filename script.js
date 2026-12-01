const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const shapeSelect = document.getElementById('shape');
const clearBtn = document.getElementById('clearBtn');

let startX = 0;
let startY = 0;

ctx.lineWidth = 2;
ctx.strokeStyle = '#1f4e9c';

// Get mouse position relative to the canvas
function getPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

// Capture starting coordinates
canvas.addEventListener('mousedown', function (event) {
  const pos = getPos(event);
  startX = pos.x;
  startY = pos.y;
});

// Capture ending coordinates and draw the selected shape
canvas.addEventListener('mouseup', function (event) {
  const pos = getPos(event);
  const endX = pos.x;
  const endY = pos.y;
  const shape = shapeSelect.value;

  if (shape === 'line') {
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  } else if (shape === 'rectangle') {
    ctx.strokeRect(startX, startY, endX - startX, endY - startY);
  } else if (shape === 'circle') {
    const radius = Math.sqrt(
      Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)
    );
    ctx.beginPath();
    ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
    ctx.stroke();
  }
});

// Clear the canvas
clearBtn.addEventListener('click', function () {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});