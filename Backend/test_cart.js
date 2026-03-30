

async function testCart() {
  try {
    // 1. Login
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'seller@velora.com', password: 'Velora@123' })
    });
    const { token } = await loginRes.json();
    console.log('Token acquired:', token);

    // 2. Get Products
    const productsRes = await fetch('http://localhost:5000/api/products');
    const { products } = await productsRes.json();
    console.log('Products fetched:', products.length);
    const p1 = products[0];

    // 3. Add to cart
    const addToCartRes = await fetch('http://localhost:5000/api/cart', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ productId: p1._id, quantity: 1, size: p1.sizes?.[0] || '', color: p1.colors?.[0] || '' })
    });
    const cart1 = await addToCartRes.json();
    console.log('Cart after add res:', cart1);

    // 4. Get Cart
    const getCartRes = await fetch('http://localhost:5000/api/cart', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const cart2 = await getCartRes.json();
    console.log('Fetched Cart:', cart2.products);
  } catch(e) {
    console.error(e);
  }
}

testCart();
