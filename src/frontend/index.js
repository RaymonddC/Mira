console.log('Mira app starting...');

// Wait for DOM to be ready
window.addEventListener('DOMContentLoaded', () => {
  console.log('DOM ready, rendering UI...');

  const app = document.createElement('div');
  app.style.cssText = 'padding: 20px; font-family: Arial, sans-serif;';
  app.innerHTML = `
    <h1 style="color: #172B4D;">🎉 Mira - AI Ticket Generator</h1>
    <p style="color: #42526E;">Hello! The app is working!</p>
    <p style="color: #36B37E;">✓ If you see this, everything loaded successfully.</p>
  `;

  document.body.appendChild(app);
  console.log('UI rendered successfully');
});

console.log('Mira app script loaded');
