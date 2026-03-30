# Seller Panel (Vendor Dashboard)

## Backend API structure

### Authentication

- `POST /api/auth/register`
  - Register buyer or seller
  - Seller payload can include `storeName`, `contactNumber`, `businessAddress`
- `POST /api/auth/login`
  - Returns JWT plus seller profile fields
- `GET /api/auth/me`
  - Returns current authenticated user profile
- `PUT /api/auth/profile`
  - Updates seller profile details

### Products

- `GET /api/products`
  - Public storefront products
- `GET /api/products/:id`
  - Product details
- `POST /api/products`
  - Seller/Admin only
  - Creates product linked to `req.user._id`
- `PUT /api/products/:id`
  - Seller can update only their own product
- `DELETE /api/products/:id`
  - Seller can delete only their own product
- `GET /api/products/seller`
  - Returns products owned by logged-in seller

### Orders

- `POST /api/orders`
  - Creates customer order
  - Each order line stores `sellerId`, `productName`, `productImage`, `unitPrice`
- `GET /api/orders/user`
  - Customer order history
- `GET /api/orders/seller`
  - Seller-only view of order items belonging to that seller
- `GET /api/orders`
  - Admin-only full order list
- `PUT /api/orders/:id`
  - Admin order status update

### Seller dashboard

- `GET /api/seller/dashboard`
  - Seller stats
  - Recent products
  - Recent seller orders

## Database schema

### Users

```js
{
  name: String,
  email: String,
  password: String,
  role: 'user' | 'seller' | 'admin',
  storeName: String,
  contactNumber: String,
  businessAddress: String,
  sellerStatus: 'pending' | 'approved' | 'rejected'
}
```

### Products

```js
{
  name: String,
  description: String,
  price: Number,
  category: String,
  images: [String],
  sizes: [String],
  colors: [String],
  stock: Number,
  seller: ObjectId('User')
}
```

### Orders

```js
{
  userId: ObjectId('User'),
  products: [
    {
      productId: ObjectId('Product'),
      sellerId: ObjectId('User'),
      productName: String,
      productImage: String,
      unitPrice: Number,
      quantity: Number
    }
  ],
  totalAmount: Number,
  shippingAddress: String,
  paymentStatus: String,
  orderStatus: String
}
```

### Cart

```js
{
  userId: ObjectId('User'),
  items: [
    {
      productId: ObjectId('Product'),
      quantity: Number,
      size: String,
      color: String
    }
  ]
}
```

## Frontend component structure

### New seller route

- `Frontend/src/app/pages/SellerDashboardPage.tsx`
  - Seller-only dashboard page
  - Loads dashboard stats and seller orders

### Seller UI components

- `Frontend/src/app/components/seller/SellerStatsCard.tsx`
  - KPI cards
- `Frontend/src/app/components/seller/SellerProductForm.tsx`
  - Product create form
  - Multi-image preview before upload
  - Sends images as base64 strings for local development
- `Frontend/src/app/components/seller/SellerOrdersTable.tsx`
  - Seller-specific order listing

### Existing auth UI extended

- `Frontend/src/app/components/AuthDialog.tsx`
  - Seller signup now collects `storeName` and `contactNumber`

## Sample flow

1. Seller signs up with role `seller`
2. Seller opens `/seller/dashboard`
3. Seller uploads a product with images
4. Product is saved with `seller` id
5. Customer places order
6. Backend stores seller ownership on each order line
7. Seller sees only their own order items in dashboard

## Image upload note

The sample implementation currently uses base64 image strings because it works with the existing JSON API and avoids extra infrastructure. For production:

- Upload files to Cloudinary or S3 first
- Store returned asset URLs in `Product.images`
- Keep the preview logic from `SellerProductForm.tsx`
