/* ==========================================================================
   CloudScale S3 Demo Website - Interactive Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize AWS S3 Cost Calculator
  initCostCalculator();

  // 2. Initialize Terminal Simulation Animation
  initTerminalAnimation();

  // 3. Smooth scrolling for internal anchor links
  initSmoothScroll();
});

/**
 * AWS S3 Cost Calculator Logic
 * AWS S3 Standard Pricing:
 * - Storage: ~$0.023 per GB/month
 * - Data Transfer Out: First 100GB/month free, then ~$0.09 per GB
 * - GET requests: ~$0.0004 per 1,000 requests
 */
function initCostCalculator() {
  const storageInput = document.getElementById('calc-storage');
  const transferInput = document.getElementById('calc-transfer');
  const storageValDisplay = document.getElementById('val-storage');
  const transferValDisplay = document.getElementById('val-transfer');
  const priceDisplay = document.getElementById('total-price');

  if (!storageInput || !transferInput || !priceDisplay) return;

  function calculateCost() {
    const storageGB = parseFloat(storageInput.value) || 0;
    const transferGB = parseFloat(transferInput.value) || 0;

    // Update range text displays
    if (storageValDisplay) storageValDisplay.textContent = `${storageGB} GB`;
    if (transferValDisplay) transferValDisplay.textContent = `${transferGB} GB`;

    // Calculate S3 Storage cost ($0.023/GB)
    const storageCost = storageGB * 0.023;

    // Calculate Data Transfer Out cost (First 100 GB Free)
    const billableTransfer = Math.max(0, transferGB - 100);
    const transferCost = billableTransfer * 0.09;

    const totalCost = storageCost + transferCost;

    // Animate price display
    priceDisplay.textContent = `$${totalCost.toFixed(2)}`;
  }

  storageInput.addEventListener('input', calculateCost);
  transferInput.addEventListener('input', calculateCost);

  // Initial calculation
  calculateCost();
}

/**
 * Console/Terminal Typing Effect Simulation
 */
function initTerminalAnimation() {
  const consoleOutput = document.getElementById('console-output');
  if (!consoleOutput) return;

  const logs = [
    '<span class="console-cmd">$ aws s3 sync ./website s3://my-cloudscale-demo-bucket --delete</span>',
    'upload: ./index.html to s3://my-cloudscale-demo-bucket/index.html',
    'upload: ./styles.css to s3://my-cloudscale-demo-bucket/styles.css',
    'upload: ./app.js to s3://my-cloudscale-demo-bucket/app.js',
    'upload: ./assets/hero.png to s3://my-cloudscale-demo-bucket/assets/hero.png',
    'upload: ./error.html to s3://my-cloudscale-demo-bucket/error.html',
    '<span class="console-success">✓ S3 Static Web Hosting Deployment Complete!</span>',
    'Endpoint: <a href="#" style="color:#38bdf8;text-decoration:underline;">http://my-cloudscale-demo-bucket.s3-website-us-east-1.amazonaws.com</a>'
  ];

  let currentLine = 0;
  consoleOutput.innerHTML = '';

  function typeNextLine() {
    if (currentLine < logs.length) {
      const lineDiv = document.createElement('div');
      lineDiv.innerHTML = logs[currentLine];
      consoleOutput.appendChild(lineDiv);
      currentLine++;
      setTimeout(typeNextLine, 700);
    }
  }

  // Trigger animation after brief delay
  setTimeout(typeNextLine, 500);
}

/**
 * Smooth Scroll Implementation
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * Toast Notification Trigger
 */
function triggerDeployToast() {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: #0f172a;
    border: 1px solid #6366f1;
    color: #fff;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.5);
    z-index: 9999;
    font-family: sans-serif;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    animation: slideUp 0.3s ease-out;
  `;
  toast.innerHTML = `
    <span style="color:#10b981;font-size:1.2rem;">⚡</span>
    <span>S3 Static Hosting standard protocol operational!</span>
  `;
  
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4000);
}
