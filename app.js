require('./otel');
const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();
const port = process.env.PORT || 3000;

const products = [
  {
    id: 'prod-1',
    name: 'Classic T-Shirt',
    description: 'Comfortable cotton shirt in a neutral color.',
    price: 18.0,
  },
  {
    id: 'prod-2',
    name: 'Travel Backpack',
    description: 'Compact backpack ideal for daily travel and errands.',
    price: 42.0,
  },
  {
    id: 'prod-3',
    name: 'Wireless Earbuds',
    description: 'Simple audio earbuds with long battery life.',
    price: 55.0,
  },
];

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(
  session({
    secret: 'simple-ecommerce-secret',
    resave: false,
    saveUninitialized: true,
  })
);

function getCart(req) {
  if (!req.session.cart) {
    req.session.cart = {};
  }

  const items = Object.entries(req.session.cart).map(([productId, quantity]) => {
    const product = products.find((item) => item.id === productId);
    return {
      product,
      quantity,
      total: product.price * quantity,
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  return { items, subtotal };
}

app.get('/', (req, res) => {
  const cart = getCart(req);
  res.render('home', { products, cart });
});

app.get('/products', (req, res) => {
  const cart = getCart(req);
  res.render('products', { products, cart });
});

app.post('/cart/add', (req, res) => {
  const { productId } = req.body;
  if (!productId) {
    return res.redirect('/products');
  }

  req.session.cart = req.session.cart || {};
  req.session.cart[productId] = (req.session.cart[productId] || 0) + 1;
  res.redirect('/cart');
});

app.post('/cart/remove', (req, res) => {
  const { productId } = req.body;
  if (req.session.cart && req.session.cart[productId]) {
    delete req.session.cart[productId];
  }
  res.redirect('/cart');
});

app.get('/cart', (req, res) => {
  const cart = getCart(req);
  res.render('cart', { cart });
});

app.get('/checkout', (req, res) => {
  const cart = getCart(req);
  if (cart.items.length === 0) {
    return res.redirect('/cart');
  }
  res.render('checkout', { cart });
});

app.post('/checkout', (req, res) => {
  const { paymentMethod } = req.body;
  const cart = getCart(req);
  if (!paymentMethod || cart.items.length === 0) {
    return res.redirect('/checkout');
  }

  const order = {
    id: `ORD-${Date.now()}`,
    items: cart.items,
    subtotal: cart.subtotal,
    paymentMethod,
  };

  req.session.order = order;
  req.session.cart = {};

  res.redirect('/order');
});

app.get('/order', (req, res) => {
  const order = req.session.order;
  if (!order) {
    return res.redirect('/');
  }
  res.render('order', { order });
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(port, () => {
  console.log(`Simple ecommerce app running at http://localhost:${port}`);
});
