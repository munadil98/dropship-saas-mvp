// Your Google Sheet Web App URL
const API_URL = "https://script.google.com/macros/s/AKfycbzBvtHDuCxkENoEug0P9vKxhI-4ZBnPFCA-LR-4eOBOsP_gr1Z9BB8NRBdp6LQMgryt/exec";

// Load products from Google Sheet
document.getElementById('loadProducts').addEventListener('click', async () => {
    const res = await fetch(API_URL);
    const data = await res.json();

    const container = document.getElementById('productsContainer');
    container.innerHTML = '';

    data.forEach(product => {
        const div = document.createElement('div');
        div.className = 'productCard';
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ${product.price} BDT</p>
        `;
        container.appendChild(div);
    });
});

// AI Description Generator (placeholder)
document.getElementById('generateDesc').addEventListener('click', async () => {
    const productName = document.getElementById('productName').value;
    const output = document.getElementById('aiOutput');

    if(!productName){
        output.innerText = "Enter a product name!";
        return;
    }

    // Placeholder: Replace with OpenAI or Dropshop AI integration
    output.innerText = `Generated description for "${productName}" will appear here.`;
});
