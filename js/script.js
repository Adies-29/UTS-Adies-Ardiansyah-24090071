
const VALID_PASSWORD = '24090071';
const modal = document.getElementById('customAlert');
const modalMsg = document.getElementById('modalMessage');
const modalOk = document.getElementById('modalOkButton');


function showAlert(message, isSuccess = false) {
    modalMsg.textContent = message;
    modal.style.display = 'flex';

    const newOkButton = modalOk.cloneNode(true);
    modalOk.parentNode.replaceChild(newOkButton, modalOk);

    newOkButton.addEventListener('click', function () {
        modal.style.display = 'none';
        if (isSuccess) {
            window.location.href = 'dashboard.html';
        }
    });
}
const dashboardData = {
    totalProducts: 120,
    totalSales: 80,
    totalRevenue: 1250000
}

function loadDashboardData() {

    const formatRupiah = (number) => new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);

    const productsEl = document.getElementById('total-products');
    const salesEl = document.getElementById('total-sales');
    const revenueEl = document.getElementById('total-revenue');

    if (productsEl) productsEl.textContent = dashboardData.totalProducts;
    if (salesEl) salesEl.textContent = dashboardData.totalSales;
    if (revenueEl) revenueEl.textContent = formatRupiah(dashboardData.totalRevenue);
}



const productList = [
    { id: 1, name: "Kopi Gayo", price: 25000, stock: 50 },
    { id: 2, name: "Teh Hitam", price: 18000, stock: 30 },
    { id: 3, name: "Coklat Aceh", price: 30000, stock: 20 }
];



function loadProductTable() {
    const tableBody = document.getElementById('product-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = ''; 

    productList.forEach((product, index) => {
        const row = tableBody.insertRow();
        row.insertCell().textContent = index + 1;
        row.insertCell().textContent = product.name;
        row.insertCell().textContent = new Intl.NumberFormat('id-ID').format(product.price);
        row.insertCell().textContent = product.stock;

        const actionCell = row.insertCell();

        
        const editButton = document.createElement('button');
        editButton.innerHTML = '✎'; 
        editButton.className = 'edit-btn';
        editButton.onclick = () => alert(`Edit produk: ${product.name}`);

        const deleteButton = document.createElement('button');
        deleteButton.innerHTML = '🗑️'; 
        deleteButton.className = 'delete-btn';
        deleteButton.onclick = () => showDeleteModal(product.id, product.name, row);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
    });
}


document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();

            if (!email || !password) {
                showAlert('Email dan Password harus diisi');
                return;
            }
            if (!email.toLowerCase().endsWith('@gmail.com')) {
                showAlert('Email harus menggunakan @gmail.com');
                return;
            }

            const loading = 1000;
            if (password === VALID_PASSWORD) {
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, loading);
            } else {
                showAlert('Password (NIM) salah!');
            }
        });
    }

    const hamburgerBtn = document.getElementById('hamburger-btn');
    const sidebar = document.querySelector('.sidebar');
    const closeBtn = document.getElementById('close-menu-btn');
    const overlay = document.getElementById('overlay');


    if (hamburgerBtn && sidebar && closeBtn && overlay) {

        const openSidebar = () => {
            sidebar.classList.add('open');
            overlay.classList.add('open');
        };

        const closeSidebar = () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('open');
        };


        hamburgerBtn.addEventListener('click', openSidebar);
        closeBtn.addEventListener('click', closeSidebar);
        overlay.addEventListener('click', closeSidebar);
    }



    const deleteConfirmationModal = document.getElementById('deleteConfirmationModal');
    const deleteProductNameText = document.getElementById('deleteProductNameText');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    let currentProductToDelete = null; 

    window.showDeleteModal = (id, name, rowElement) => {
        currentProductToDelete = { id, name, row: rowElement };
        
        if (deleteProductNameText) {
            deleteProductNameText.textContent = `Yakin ingin menghapus produk "${name}"?`;
        }
        if (deleteConfirmationModal) {
          
            deleteConfirmationModal.style.display = 'flex';
        }
    };

    const hideDeleteModal = () => {
        if (deleteConfirmationModal) {
            deleteConfirmationModal.style.display = 'none';
        }
        currentProductToDelete = null;
    };


    const path = window.location.pathname;
    if (path.includes('dashboard.html')) {
        loadDashboardData();
    }
    else if (path.includes('products.html')) {
        loadProductTable();
    }

    if (cancelDeleteBtn) {
        cancelDeleteBtn.addEventListener('click', hideDeleteModal);
    }

    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', () => {
            if (currentProductToDelete) {
                const { id, name } = currentProductToDelete;
                const indexToDelete = productList.findIndex(product => product.id === id);
                if (indexToDelete > -1) {
                    productList.splice(indexToDelete, 1);
                }


                loadProductTable();

                hideDeleteModal();

                alert(`Produk "${name}" berhasil dihapus!`);

            }
        });
    }
});



