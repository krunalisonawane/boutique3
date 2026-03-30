import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { SellerStatsCard } from '../components/seller/SellerStatsCard';
import { SellerProductForm } from '../components/seller/SellerProductForm';
import { SellerOrdersTable } from '../components/seller/SellerOrdersTable';

interface SellerDashboardData {
  stats: {
    totalProducts: number;
    ordersReceived: number;
    totalEarnings: number;
    totalStock: number;
  };
  recentProducts: Array<{
    _id: string;
    name: string;
    price: number;
    stock: number;
    images?: string[];
    category: string;
  }>;
  recentOrders: any[];
}

export function SellerDashboardPage() {
  const currentUser = api.getCurrentUser();
  const [dashboard, setDashboard] = useState<SellerDashboardData | null>(null);
  const [sellerOrders, setSellerOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setIsLoading(true);
    setError('');

    try {
      const [dashboardData, sellerOrdersData] = await Promise.all([
        api.getSellerDashboard(),
        api.getSellerOrders(),
      ]);

      setDashboard(dashboardData);
      setSellerOrders(sellerOrdersData);
    } catch (err: any) {
      setError(err.message || 'Failed to load seller dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser?.role === 'seller' || currentUser?.role === 'admin') {
      loadDashboard();
    } else {
      setIsLoading(false);
    }
  }, []);

  if (!currentUser) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl text-black" style={{ fontFamily: 'Playfair Display, serif' }}>
          Seller Panel
        </h1>
        <p className="mt-4 text-black/65">Please sign in with a seller account to manage products.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-xs uppercase tracking-[0.3em] text-white"
        >
          Return Home
        </Link>
      </section>
    );
  }

  if (currentUser.role !== 'seller' && currentUser.role !== 'admin') {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl text-black" style={{ fontFamily: 'Playfair Display, serif' }}>
          Seller Access Required
        </h1>
        <p className="mt-4 text-black/65">
          Register as a seller to get product management, seller-only orders, and dashboard analytics.
        </p>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f7f1e7_0%,#fffdf9_30%,#ffffff_100%)]">
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="rounded-[36px] bg-[radial-gradient(circle_at_top_left,#fff2cf,transparent_45%),linear-gradient(135deg,#171717,#2d2414)] px-8 py-10 text-white shadow-[0_30px_100px_rgba(0,0,0,0.18)]">
          <p className="text-[11px] uppercase tracking-[0.45em] text-white/60">Vendor Dashboard</p>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                {currentUser.storeName || 'Your Boutique Store'}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-white/72">
                Manage inventory, track seller-specific orders, and upload new boutique pieces from one place.
              </p>
            </div>
            <div className="rounded-full border border-white/15 px-5 py-3 text-sm text-white/80">
              {currentUser.name} | {currentUser.email}
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <SellerStatsCard
            label="Products"
            value={dashboard?.stats.totalProducts ?? (isLoading ? '...' : 0)}
            detail="All active listings owned by this seller"
          />
          <SellerStatsCard
            label="Orders"
            value={dashboard?.stats.ordersReceived ?? (isLoading ? '...' : 0)}
            detail="Orders containing your products"
          />
          <SellerStatsCard
            label="Earnings"
            value={`Rs. ${(dashboard?.stats.totalEarnings ?? 0).toLocaleString()}`}
            detail="Seller-side gross sales snapshot"
          />
          <SellerStatsCard
            label="Stock"
            value={dashboard?.stats.totalStock ?? (isLoading ? '...' : 0)}
            detail="Combined units available across your catalog"
          />
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <SellerProductForm onProductSaved={loadDashboard} />

          <div className="rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
            <h2 className="text-2xl text-black" style={{ fontFamily: 'Playfair Display, serif' }}>
              Your Listings
            </h2>
            <p className="mt-1 text-sm text-black/55">Recent products that are already live on the storefront.</p>

            <div className="mt-6 space-y-4">
              {(dashboard?.recentProducts || []).length === 0 && (
                <p className="text-sm text-black/55">No products yet. Add your first listing from the form.</p>
              )}

              {(dashboard?.recentProducts || []).map((product) => (
                <div
                  key={product._id}
                  className="flex items-center gap-4 rounded-3xl border border-black/8 bg-[#FCFBF8] p-3"
                >
                  <img
                    src={product.images?.[0] || 'https://placehold.co/200x200?text=Product'}
                    alt={product.name}
                    className="h-20 w-20 rounded-2xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-black">{product.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.25em] text-black/40">{product.category}</p>
                    <p className="mt-2 text-sm text-black/65">
                      Rs. {product.price.toLocaleString()} | {product.stock} in stock
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <SellerOrdersTable orders={sellerOrders} />
        </div>
      </section>
    </div>
  );
}
