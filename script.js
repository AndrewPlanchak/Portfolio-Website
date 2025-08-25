// Only use the accent colors for blobs
const colors = ['#EE8434', '#C95D63', '#AE8799'];
const svg = document.querySelector('.background-svg');
const blobCount = 15;

// Set SVG dimensions (adjust if your SVG is a different size)
const svgWidth = 2000;
const svgHeight = 1000;

// Store blob data for animation
const blobs = [];

for (let i = 0; i < blobCount; i++) {
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  
  const r = Math.random() * 150 + 50;
  const startX = Math.random() * (svgWidth - r * 2) + r;
  const startY = Math.random() * (svgHeight - r * 2) + r;

  circle.setAttribute('cx', `${startX}`);
  circle.setAttribute('cy', `${startY}`);
  circle.setAttribute('r', `${r}`);
  circle.setAttribute('fill', colors[Math.floor(Math.random() * colors.length)]);
  circle.setAttribute('opacity', Math.random() * 0.2 + 0.15);

  group.setAttribute('class', 'blob');
  group.appendChild(circle);
  svg.appendChild(group);

  // Assign random velocity, reduced by 60 percent
  blobs.push({
    circle,
    r,
    x: startX,
    y: startY,
    vx: (Math.random() - 0.5) * 1.5 * 0.4, // 40% of original speed
    vy: (Math.random() - 0.5) * 1.5 * 0.4  // 40% of original speed
  });
}

// Animation loop
function animateBlobs() {
  blobs.forEach(blob => {
    blob.x += blob.vx;
    blob.y += blob.vy;

    // Wrap horizontally
    if (blob.x < -blob.r) blob.x = svgWidth + blob.r;
    if (blob.x > svgWidth + blob.r) blob.x = -blob.r;

    // Wrap vertically
    if (blob.y < -blob.r) blob.y = svgHeight + blob.r;
    if (blob.y > svgHeight + blob.r) blob.y = -blob.r;

    blob.circle.setAttribute('cx', blob.x);
    blob.circle.setAttribute('cy', blob.y);
  });
  requestAnimationFrame(animateBlobs);
}

animateBlobs();

document.querySelectorAll('.button-text').forEach(btn => {
  btn.addEventListener('click', function() {
    const projectId = btn.getAttribute('data-project') + '-projects';
    const projectList = document.getElementById(projectId);
    const isActive = projectList.classList.contains('active');

    // Close all project lists
    document.querySelectorAll('.project-list').forEach(list => {
      list.classList.remove('active');
    });

    // If not already open, open the clicked one
    if (!isActive) {
      projectList.classList.add('active');
    }
    // If already open, all lists stay closed
  });
});