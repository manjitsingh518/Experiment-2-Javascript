const svg = document.getElementById('canvas');
const colorInput = document.getElementById('color');
const widthInput = document.getElementById('width');
const widthVal = document.getElementById('widthVal');
const clearBtn = document.getElementById('clear');

let drawing = false;
let pathEl = null;

// Update width label
widthInput.addEventListener('input', () => {
  widthVal.textContent = widthInput.value + 'px';
});

function svgPoint(evt) {
  // Convert client coords to SVG coords
  const pt = svg.createSVGPoint();
  pt.x = evt.clientX;
  pt.y = evt.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

function startDraw(evt) {
  drawing = true;
  const { x, y } = svgPoint(evt);
  pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  pathEl.setAttribute('fill', 'none');
  pathEl.setAttribute('stroke', colorInput.value);
  pathEl.setAttribute('stroke-width', widthInput.value);
  pathEl.setAttribute('stroke-linecap', 'round');
  pathEl.setAttribute('stroke-linejoin', 'round');
  pathEl.setAttribute('d', `M ${x} ${y}`);
  svg.appendChild(pathEl);
  evt.preventDefault();
}

function draw(evt) {
  if (!drawing || !pathEl) return;
  const { x, y } = svgPoint(evt);
  const d = pathEl.getAttribute('d');
  pathEl.setAttribute('d', d + ` L ${x} ${y}`);
  evt.preventDefault();
}

function endDraw(evt) {
  if (!drawing) return;
  drawing = false;
  pathEl = null;
  evt && evt.preventDefault();
}

// Mouse events
svg.addEventListener('mousedown', startDraw);
svg.addEventListener('mousemove', draw);
svg.addEventListener('mouseup', endDraw);
svg.addEventListener('mouseleave', endDraw);

// Optional: support touch (won't interfere with mouse)
svg.addEventListener('touchstart', (e) => startDraw(e.touches[0]), {passive:false});
svg.addEventListener('touchmove', (e) => draw(e.touches[0]), {passive:false});
svg.addEventListener('touchend', endDraw);

// Clear button
clearBtn.addEventListener('click', () => {
  // Remove all path elements (keep rect border)
  [...svg.querySelectorAll('path')].forEach(p => p.remove());
});
