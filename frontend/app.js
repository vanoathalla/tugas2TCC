const API_URL = 'http://localhost:3000/notes';

let editMode = false;
let editId = null;

// Ambil daftar catatan saat halaman dibuka
window.onload = fetchNotes;

async function fetchNotes() {
    const res = await fetch(API_URL);
    const data = await res.json();
    const container = document.getElementById('notesContainer');
    container.innerHTML = '';

    data.forEach(note => {
        const div = document.createElement('div');
        div.className = 'note-item';
        div.innerHTML = `
            <h3>${note.judul}</h3>
            <p>${note.isi}</p>
            <div class="actions">
                <button class="edit" onclick="prepareEdit(${note.id}, '${note.judul}', '${note.isi}')">Edit</button>
                <button class="delete" onclick="deleteNote(${note.id})">Hapus</button>
            </div>
        `;
        container.appendChild(div);
    });
}

async function handleSimpan() {
    const judul = document.getElementById('judul').value;
    const isi = document.getElementById('isi').value;

    if (!judul || !isi) return alert("Isi dulu judul dan pesannya!");

    const method = editMode ? 'PUT' : 'POST';
    const url = editMode ? `${API_URL}/${editId}` : API_URL;

    await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul, isi })
    });

    // Reset Form
    document.getElementById('judul').value = '';
    document.getElementById('isi').value = '';
    editMode = false;
    editId = null;
    document.getElementById('btnSimpan').innerText = 'Simpan Catatan';

    fetchNotes();
}

async function deleteNote(id) {
    if (confirm("Hapus catatan ini?")) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        fetchNotes();
    }
}

function prepareEdit(id, judul, isi) {
    document.getElementById('judul').value = judul;
    document.getElementById('isi').value = isi;
    editMode = true;
    editId = id;
    document.getElementById('btnSimpan').innerText = 'Perbarui Catatan';
    window.scrollTo(0,0);
}