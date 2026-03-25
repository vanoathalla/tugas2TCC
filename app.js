const apiUrl = 'http://localhost:3000/api/notes';

const noteForm = document.getElementById('noteForm');
const notesList = document.getElementById('notesList');

// Fungsi ambil data dari backend (READ)
async function fetchNotes() {
    try {
        const response = await fetch(apiUrl);
        const notes = await response.json();
        notesList.innerHTML = '';
        
        notes.forEach(note => {
            notesList.innerHTML += `
                <div class="note-card">
                    <h3 style="margin: 0 0 10px 0;">${note.judul}</h3>
                    <p style="margin: 0 0 10px 0;">${note.isi}</p>
                    <small style="color: gray;">Dibuat: ${new Date(note.tanggal_dibuat).toLocaleString()}</small><br>
                    <button class="btn-hapus" onclick="deleteNote(${note.id})">Hapus</button>
                </div>
            `;
        });
    } catch (error) {
        console.error('Waduh gagal ngambil data:', error);
    }
}

// Fungsi nambah data (CREATE)
noteForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Biar webnye kaga ke-refresh pas disubmit
    const judul = document.getElementById('judul').value;
    const isi = document.getElementById('isi').value;

    await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul, isi })
    });

    noteForm.reset(); // Kosongin form
    fetchNotes(); // Panggil lagi datanye biar update
});

// Fungsi hapus data (DELETE)
async function deleteNote(id) {
    if(confirm('Yakin nih catatannye mau dihapus?')) {
        await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
        fetchNotes();
    }
}

// Jalanin fungsi ini pas pertama kali web dibuka
fetchNotes();