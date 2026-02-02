// Քո Instagram պրոֆիլը
const instagramLink = "https://www.instagram.com/o__online_shop/#";

// Ապրանքների ցուցակ՝ հստակ անուններով ու գներով
const products = [
  { name: "Ապրանք 1", price: "11$", img: "https://picsum.photos/400/300?random=1" },
  { name: "Ապրանք 2", price: "12$", img: "https://picsum.photos/400/300?random=2" },
  { name: "Ապրանք 3", price: "13$", img: "https://picsum.photos/400/300?random=3" },
  { name: "Ապրանք 4", price: "14$", img: "https://picsum.photos/400/300?random=4" },
  { name: "Ապրանք 5", price: "15$", img: "https://picsum.photos/400/300?random=5" },
];

const container = document.getElementById('products');

// Ավելացնում ենք ապրանքները
products.forEach(product => {
  const div = document.createElement('div');
  div.className = 'product';
  div.innerHTML = `
    <img src="${product.img}" alt="${product.name}">
    <h3>${product.name}</h3>
    <div class="price">${product.price}</div>
    <button onclick="window.location.href='${instagramLink}'">Գնել</button>
  `;
  container.appendChild(div);
});
