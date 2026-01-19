
    // Login (timur / 12345)
    const CORRECT_LOGIN = 'timur';
    const CORRECT_PASSWORD = '12345';

    const loginModal = document.getElementById('loginModal');
    const mainContent = document.querySelector('.main-content');
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();

      let hasError = false;
      document.querySelectorAll('.form-control').forEach(input => input.classList.remove('error'));
      document.querySelectorAll('.error-message').forEach(msg => msg.style.display = 'none');

      if (username !== CORRECT_LOGIN) {
        document.getElementById('username').classList.add('error');
        document.getElementById('usernameError').style.display = 'block';
        hasError = true;
      }
      if (password !== CORRECT_PASSWORD) {
        document.getElementById('password').classList.add('error');
        document.getElementById('passwordError').style.display = 'block';
        hasError = true;
      }

      if (hasError) {
        document.getElementById('generalError').style.display = 'block';
      } else {
        loginModal.style.display = 'none';
        mainContent.style.display = 'block';
      }
    });

    // Navbar scroll
    window.addEventListener('scroll', () => {
      document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
    });

    // 20 ta ovqat
    const menuItems = [
      { name: 'Double Cheese Burger', price: 59000, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
      { name: 'Pepperoni Pizza', price: 89000, img: 'https://avatars.mds.yandex.net/i?id=727c57b924863d171c39eb0e490daac57b04f927-4264887-images-thumbs&n=13' },
      { name: 'Katta Fri Kartoshka', price: 29000, img: 'https://avatars.mds.yandex.net/i?id=a32d67d8ab85654862a9c6d56c65f344bd477556-4577918-images-thumbs&n=13' },
      { name: 'Chicken Burger', price: 49000, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
      { name: 'Vegetarian Pizza', price: 79000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQJZNZL7OHehPZV81LKsFJS6GZQ7VHXsGtmw&s' },
      { name: 'Hot Dog Classic', price: 35000, img: 'https://www.irishcentral.com/uploads/article/62187/cropped_GettyImages-824948602_hot_dog___getty.jpg?t=1690117685' },
      { name: 'Shawarma Lavash', price: 45000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGJpdySgc2Y0gOhtCWgAqnrJoH8aJC6Sw0cw&s' },
      { name: 'Falafel Wrap', price: 30000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ7mRVBNr5DTUTA_sRbVkWdWtdaeRX1TWPow&s' },
      { name: 'Caesar Salad', price: 25000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJF1R0hWbk-rHulSvfnUalZYJ6XGplsH1TzA&s' },
      { name: 'Grilled Chicken Wings', price: 55000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTzJ3u7gtwvUY9gbHZX-Ifc_E1cWM7Rmy9tQ&s' },
      { name: 'Beef Steak Medium', price: 99000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrVbGFcnnDd6CxT_RmohRQ9daF21wv9rA27A&s' },
      { name: 'French Toast', price: 39000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJqHmJvAbe__qpzZHWSyGuby2Vuhr3ABWqYg&s' },
      { name: 'Pancakes with Honey', price: 40000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ67HwFEukscwpMSskxnG7HnCKXoR8A5hz_A&s' },
      { name: 'Chocolate Ice Cream', price: 20000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIVyiemrct9SOhDmwyZFu5c2Ho92YOU2_pHQ&s' },
      { name: 'Strawberry Milkshake', price: 25000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCb42wPSFwo8uXjuKkgUqQeaMcC6PHA0uj6w&s' },
      { name: 'Coca-Cola 0.5L', price: 15000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx0lNdx5Mrx72kXOWMMOC4B6U-8bHhQyQhOw&s' },
      { name: 'Fresh Orange Juice', price: 20000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-TyJ09JTHwJ6RcQGean6Ke56qJ8fAgk-fEQ&s' },
      { name: 'Americano Coffee', price: 18000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOW_H2Vrp82LMKpNKm2EFnQ50a0ezRylRzw&s' },
      { name: 'Green Tea', price: 12000, img: 'https://static.toiimg.com/photo/78092190.cms' },
      { name: 'Assorted Donuts', price: 15000, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRv9-KBWW72RglE3_0z7YijLQyQTPcZMsLGA&s' }
    ];

    const menuGrid = document.getElementById('menuGrid');

    function renderMenu(items) {
      menuGrid.innerHTML = '';
      items.forEach(item => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 col-xl-3';
        col.innerHTML = `
          <div class="card menu-card">
            <img src="${item.img}" class="card-img-top" alt="${item.name}">
            <div class="card-body text-center">
              <h5 class="card-title">${item.name}</h5>
              <p class="price">${item.price.toLocaleString()} so'm</p>
              <button class="btn btn-primary-custom add-to-cart" data-name="${item.name}" data-price="${item.price}">Savatga qo'shish</button>
            </div>
          </div>
        `;
        menuGrid.appendChild(col);
      });
    }

    // Dastlab hamma ovqatlarni ko'rsatish
    renderMenu(menuItems);

    // Qidiruv (real-time)
    document.getElementById('menuSearch').addEventListener('input', (e) => {
      const term = e.target.value.trim().toLowerCase();
      if (!term) {
        renderMenu(menuItems);
        return;
      }
      const filtered = menuItems.filter(item => item.name.toLowerCase().includes(term));
      renderMenu(filtered);
    });

    // Savat
    let cart = [];
    const cartModal = document.getElementById('cartModal');
    const cartItemsDiv = document.getElementById('cartItems');
    const totalPriceP = document.getElementById('totalPrice');
    const closeCart = document.getElementById('closeCart');
    const confirmOrder = document.getElementById('confirmOrder');

    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-to-cart')) {
        const name = e.target.dataset.name;
        const price = parseInt(e.target.dataset.price);
        const item = cart.find(i => i.name === name);
        if (item) item.quantity++;
        else cart.push({ name, price, quantity: 1 });
        updateCart();
        cartModal.style.display = 'flex';
      }
    });

    function updateCart() {
      cartItemsDiv.innerHTML = '';
      let total = 0;
      cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
          <span>${item.name}</span>
          <div class="quantity-controls">
            <button class="quantity-btn" onclick="changeQty(${index}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" onclick="changeQty(${index}, 1)">+</button>
          </div>
          <span>${(item.price * item.quantity).toLocaleString()} so'm</span>
        `;
        cartItemsDiv.appendChild(div);
        total += item.price * item.quantity;
      });
      totalPriceP.textContent = `Jami: ${total.toLocaleString()} so'm`;
    }

    window.changeQty = (index, delta) => {
      cart[index].quantity += delta;
      if (cart[index].quantity <= 0) cart.splice(index, 1);
      updateCart();
    };

    closeCart.addEventListener('click', () => cartModal.style.display = 'none');
    confirmOrder.addEventListener('click', () => {
      alert('Buyurtmangiz qabul qilindi! Tez orada yetkazib beramiz.');
      cart = [];
      updateCart();
      cartModal.style.display = 'none';
    });

    document.getElementById('cartBtn').addEventListener('click', (e) => {
      e.preventDefault();
      updateCart();
      cartModal.style.display = 'flex';
    });
