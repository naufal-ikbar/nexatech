// DATA INFORMASI
const information = {
  digital: {
    category: 'Teknologi',
    title: 'Transformasi Digital',
    content: `
          <p>
            Transformasi digital merupakan proses pemanfaatan teknologi
            untuk meningkatkan efisiensi dan produktivitas perusahaan.
          </p>

          <p>
            Melalui teknologi digital, perusahaan dapat mengelola data,
            meningkatkan kualitas pelayanan, dan memperluas jangkauan bisnis.
            NexaTech membantu perusahaan menjalani proses transformasi
            melalui solusi teknologi yang tepat.
          </p>
        `,
  },

  web: {
    category: 'Perusahaan',
    title: 'Layanan Web Development',
    content: `
          <p>
            NexaTech menyediakan layanan pembuatan website untuk
            perusahaan, bisnis, maupun kebutuhan personal.
          </p>

          <p>
            Website dikembangkan dengan memperhatikan desain,
            kemudahan penggunaan, responsivitas, dan kebutuhan pelanggan
            agar dapat diakses melalui berbagai perangkat.
          </p>
        `,
  },

  innovation: {
    category: 'Pengumuman',
    title: 'Inovasi Masa Depan',
    content: `
          <p>
            Inovasi merupakan bagian penting dalam perkembangan perusahaan.
            NexaTech terus mempelajari teknologi baru untuk menghadirkan
            solusi yang bermanfaat.
          </p>

          <p>
            Kami berkomitmen untuk terus berkembang, menciptakan ide baru,
            serta menghadirkan layanan yang relevan dengan kebutuhan
            masyarakat di era digital.
          </p>
        `,
  },
};

// FUNGSI MENAMPILKAN DETAIL INFORMASI
function showDetail(id) {
  const data = information[id];

  document.getElementById('detail-content').innerHTML = `
        <span class="text-blue-600 font-semibold">
          ${data.category}
        </span>

        <h1 class="text-3xl font-bold mt-3 mb-6">
          ${data.title}
        </h1>

        <div class="text-slate-600 leading-8 space-y-4">
          ${data.content}
        </div>
      `;

  showPage('detail');
}

// FUNGSI NAVIGASI HALAMAN
function showPage(pageId) {
  document.querySelectorAll('.page').forEach((page) => {
    page.classList.add('hidden');
  });

  document.getElementById(pageId).classList.remove('hidden');

  window.scrollTo(0, 0);
}

const registerForm = document.getElementById('register-form');

registerForm.addEventListener('submit', async function (event) {
  event.preventDefault();
  
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;

  try {
    const response = await fetch('api/register.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name,
        email: email,
        password: password,
      }),
    });

    const result = await response.json();

    alert(result.message);

    if (result.success) {
      showPage('login');
    }
  } catch (error) {
    alert('Terjadi kesalahan pada server');
    console.error(error);
  }
});

const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  try {
    const response = await fetch('api/login.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    const result = await response.json();

    if (result.success) {
      alert(result.message);
      showPage('dashboard');
    } else {
      alert(result.message);
    }
  } catch (error) {
    alert('Server tidak dapat dihubungi');
    console.error(error);
  }
});

async function logoutUser() {
  try {
    const response = await fetch('api/logout.php', {
      method: 'POST',
    });

    const result = await response.json();

    alert(result.message);
    showPage('home');
  } catch (error) {
    alert('Gagal logout');
    console.error(error);
  }
}

async function openServicesPage() {
  showPage('services');
  await loadServices();
}

async function loadServices() {
  const list = document.getElementById('service-list');

  try {
    const response = await fetch('api/services.php');
    const result = await response.json();

    if (!result.success) {
      list.innerHTML = `<p class="p-6 text-red-500">${result.message}</p>`;
      return;
    }

    if (result.data.length === 0) {
      list.innerHTML = '<p class="p-6 text-slate-500">Belum ada layanan.</p>';
      return;
    }

    list.innerHTML = result.data
      .map(
        (service) => `
          <article class="p-6">
            <div class="flex justify-between gap-4">
              <div>
                <h3 class="text-lg font-bold mb-2">${escapeHtml(service.name)}</h3>
                <p class="text-slate-600 whitespace-pre-line">${escapeHtml(service.description)}</p>
              </div>
              <div class="flex flex-col gap-2 shrink-0">
                <button onclick="editService(${service.id})"
                  class="px-3 py-2 text-sm border rounded-lg text-blue-600 hover:bg-blue-50">Ubah</button>
                <button onclick="deleteService(${service.id})"
                  class="px-3 py-2 text-sm border rounded-lg text-red-600 hover:bg-red-50">Hapus</button>
              </div>
            </div>
          </article>
        `,
      )
      .join('');
  } catch (error) {
    list.innerHTML = '<p class="p-6 text-red-500">Gagal memuat layanan.</p>';
  }
}

function escapeHtml(value) {
  const element = document.createElement('div');
  element.textContent = value;
  return element.innerHTML;
}

async function editService(id) {
  try {
    const response = await fetch(`api/services.php?id=${id}`);
    const result = await response.json();

    if (!result.success) {
      alert(result.message);
      return;
    }

    document.getElementById('service-id').value = result.data.id;
    document.getElementById('service-name').value = result.data.name;
    document.getElementById('service-description').value = result.data.description;
    document.getElementById('service-form-title').textContent = 'Ubah Layanan';
    document.getElementById('service-cancel').classList.remove('hidden');
    document.getElementById('service-name').focus();
  } catch (error) {
    alert('Gagal mengambil data layanan');
  }
}

function resetServiceForm() {
  document.getElementById('service-form').reset();
  document.getElementById('service-id').value = '';
  document.getElementById('service-form-title').textContent = 'Tambah Layanan';
  document.getElementById('service-cancel').classList.add('hidden');
}

const serviceForm = document.getElementById('service-form');

serviceForm.addEventListener('submit', async function (event) {
  event.preventDefault();

  const id = document.getElementById('service-id').value;
  const name = document.getElementById('service-name').value.trim();
  const description = document.getElementById('service-description').value.trim();

  try {
    const response = await fetch('api/services.php', {
      method: id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: id ? Number(id) : undefined, name, description }),
    });
    const result = await response.json();

    if (!result.success) {
      alert(result.message);
      return;
    }

    alert(result.message);
    resetServiceForm();
    await loadServices();
  } catch (error) {
    alert('Gagal menyimpan layanan');
  }
});

async function deleteService(id) {
  if (!confirm('Hapus layanan ini?')) return;

  try {
    const response = await fetch('api/services.php', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    const result = await response.json();

    if (!result.success) {
      alert(result.message);
      return;
    }

    alert(result.message);
    resetServiceForm();
    await loadServices();
  } catch (error) {
    alert('Gagal menghapus layanan');
  }
}
