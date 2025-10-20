// Dapatkan elemen-elemen DOM yang dibutuhkan
const form = document.getElementById('inventory-form');
const tableBody = document.querySelector('#inventory-table tbody');

// Kunci untuk localStorage
const STORAGE_KEY = 'simple_inventory';

// Fungsi untuk mendapatkan data inventaris dari localStorage
function getInventory() {
    const json = localStorage.getItem(STORAGE_KEY);
    // Kembalikan array kosong jika tidak ada data
    return json ? JSON.parse(json) : [];
}

// Fungsi untuk menyimpan data inventaris ke localStorage
function saveInventory(inventory) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory));
}

// Fungsi untuk me-render (menampilkan) daftar inventaris di tabel
function renderInventory() {
    const inventory = getInventory();
    tableBody.innerHTML = ''; // Kosongkan tabel sebelum diisi ulang

    if (inventory.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Inventaris kosong. Tambahkan item baru!</td></tr>';
        return;
    }

    inventory.forEach((item, index) => {
        const row = tableBody.insertRow();
        
        // Kolom No.
        row.insertCell().textContent = index + 1; 
        
        // Kolom Nama Barang
        row.insertCell().textContent = item.name;
        
        // Kolom Jumlah
        row.insertCell().textContent = item.quantity;
        
        // Kolom Aksi (Tombol Hapus)
        const actionCell = row.insertCell();
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Hapus';
        deleteBtn.className = 'delete-btn';
        // Tambahkan event listener untuk menghapus item berdasarkan index
        deleteBtn.addEventListener('click', () => deleteItem(index)); 
        actionCell.appendChild(deleteBtn);
    });
}

// Fungsi untuk menangani penambahan item baru
function addItem(event) {
    event.preventDefault(); // Mencegah form submit default (reload halaman)

    const itemNameInput = document.getElementById('item-name');
    const itemQuantityInput = document.getElementById('item-quantity');

    const name = itemNameInput.value.trim();
    const quantity = parseInt(itemQuantityInput.value, 10);

    // Validasi sederhana
    if (name && !isNaN(quantity) && quantity > 0) {
        const inventory = getInventory();
        
        // Buat objek item baru
        const newItem = { name: name, quantity: quantity };
        inventory.push(newItem);
        
        saveInventory(inventory);
        renderInventory();

        // Reset form
        form.reset();
    } else {
        alert('Mohon isi Nama Barang dan Jumlah yang valid (lebih dari 0).');
    }
}

// Fungsi untuk menghapus item
function deleteItem(index) {
    if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
        const inventory = getInventory();
        
        // Hapus 1 item pada index yang ditentukan
        inventory.splice(index, 1); 
        
        saveInventory(inventory);
        renderInventory();
    }
}

// Event Listener untuk form saat disubmit
form.addEventListener('submit', addItem);

// Panggil renderInventory() saat halaman dimuat
document.addEventListener('DOMContentLoaded', renderInventory);