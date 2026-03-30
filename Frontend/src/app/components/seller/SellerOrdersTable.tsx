interface SellerOrder {
  _id: string;
  createdAt: string;
  orderStatus: string;
  paymentStatus: string;
  sellerTotal: number;
  customer?: {
    name?: string;
    email?: string;
  };
  products: Array<{
    _id?: string;
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
}

interface SellerOrdersTableProps {
  orders: SellerOrder[];
}

export function SellerOrdersTable({ orders }: SellerOrdersTableProps) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
      <div className="border-b border-black/8 px-6 py-5">
        <h2 className="text-xl text-black" style={{ fontFamily: 'Playfair Display, serif' }}>
          Recent Orders
        </h2>
        <p className="mt-1 text-sm text-black/55">Each seller only sees their own order items.</p>
      </div>

      <div className="divide-y divide-black/8">
        {orders.length === 0 && (
          <div className="px-6 py-8 text-sm text-black/55">No seller orders yet.</div>
        )}

        {orders.map((order) => (
          <div key={order._id} className="px-6 py-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm font-semibold text-black">
                  {order.customer?.name || 'Customer'}{' '}
                  <span className="font-normal text-black/45">({order.customer?.email || 'N/A'})</span>
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.25em] text-black/45">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {order.products.map((item, index) => (
                    <span
                      key={`${order._id}-${index}`}
                      className="rounded-full bg-[#F5F1E9] px-3 py-1 text-xs text-black/70"
                    >
                      {item.productName} x{item.quantity}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-sm text-black/70 md:text-right">
                <p>
                  <span className="text-black/45">Order:</span> {order.orderStatus}
                </p>
                <p className="mt-1">
                  <span className="text-black/45">Payment:</span> {order.paymentStatus}
                </p>
                <p className="mt-2 text-base font-semibold text-black">
                  Rs. {order.sellerTotal.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
