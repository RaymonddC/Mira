import { invoke } from '@forge/bridge';

console.log('Script starting...');

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function init() {
  console.log('Initializing UI...');

  // Create root container
  const root = document.createElement('div');
  root.id = 'app-root';
  root.style.cssText = 'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 20px;';

  // Build UI
  root.innerHTML = `
    <h2 style="color: #172B4D; margin: 0 0 10px 0;">🎉 AI Ticket Generator</h2>
    <p style="color: #6B778C; margin-bottom: 20px;">Simple working version - UI Kit 2</p>
    <button id="testBtn" style="
      background: #0052CC;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 3px;
      cursor: pointer;
      font-size: 14px;
    ">Test Connection</button>
    <div id="status" style="
      padding: 10px;
      margin: 15px 0;
      border-radius: 3px;
      display: none;
    "></div>
  `;

  // Append to body
  document.body.appendChild(root);

  // Attach event listener
  document.getElementById('testBtn').addEventListener('click', testConnection);

  console.log('UI initialized successfully');
}

function showStatus(message, type) {
  const status = document.getElementById('status');
  if (!status) return;

  status.textContent = message;
  status.style.display = 'block';

  if (type === 'success') {
    status.style.background = '#E3FCEF';
    status.style.border = '1px solid #36B37E';
    status.style.color = '#006644';
  } else if (type === 'error') {
    status.style.background = '#FFEBE6';
    status.style.border = '1px solid #DE350B';
    status.style.color = '#BF2600';
  }
}

async function testConnection() {
  const btn = document.getElementById('testBtn');
  if (!btn) return;

  btn.disabled = true;
  btn.textContent = 'Testing...';
  showStatus('Testing backend connection...', '');

  try {
    const result = await invoke('getProjects', {});

    if (result.success && result.projects) {
      showStatus('✓ Success! Found ' + result.projects.length + ' projects', 'success');
    } else {
      showStatus('✓ Connected but no projects found', 'success');
    }
  } catch (err) {
    console.error('Error:', err);
    showStatus('✗ Error: ' + err.message, 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Test Connection';
  }
}
