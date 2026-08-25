// Logika Dashboard User/Developer
checkAuth('user');

document.addEventListener('DOMContentLoaded', () => {
  loadApiKeys();
});

// --- MANAJEMEN API KEY ---
async function loadApiKeys() {
  try {
    const res = await fetch('/api/keys', {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    const data = await res.json();
    const tbody = document.getElementById('api-key-list');
    if (!tbody) return;
    tbody.innerHTML = '';

    const keys = data.data || [];

    if (keys.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:#888;">Belum ada API Key. Silakan buat kunci baru.</td></tr>';
      return;
    }

    keys.forEach(k => {
      tbody.innerHTML += `
        <tr>
          <td><strong>${k.name}</strong></td>
          <td><code style="background: #f1f5f9; padding: 4px 8px; border-radius: 4px; color: #e11d48;">${k.api_key}</code></td>
          <td><span style="color: ${k.is_active ? '#047857' : '#dc3545'}; font-weight: bold;">${k.is_active ? '● Aktif' : '● Non-aktif'}</span></td>
          <td style="text-align: right;">
            <button onclick="deleteApiKey(${k.id})" class="btn btn-danger" style="padding: 4px 10px; font-size: 0.85rem;">Revoke</button>
          </td>
        </tr>
      `;
    });
  } catch (error) {
    console.error('Gagal memuat API Key:', error);
  }
}

// Menerima masukan dari Modal Custom HTML (tanpa window.prompt)
async function createApiKey(name) {
  if (!name) return;

  try {
    const res = await fetch('/api/keys', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ name })
    });
    
    const data = await res.json();
    if (data.success || res.ok) {
      loadApiKeys();
    } else {
      alert(data.message || 'Gagal membuat API Key');
    }
  } catch (error) {
    console.error('Error saat membuat API Key:', error);
  }
}

async function deleteApiKey(id) {
  if (!confirm('Apakah Anda yakin ingin menonaktifkan API Key ini? Aplikasi yang menggunakan kunci ini tidak akan bisa mengakses API lagi.')) return;
  
  try {
    await fetch(`/api/keys/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    loadApiKeys();
  } catch (error) {
    console.error('Gagal menghapus API Key:', error);
  }
}