import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { useStore, type OrderDoc } from '../context/StoreContext';

export function CartDrawer({ onViewAccountOrders }: { onViewAccountOrders: () => void }) {
  const {
    user,
    profile,
    cart,
    cartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    placeOrder,
  } = useStore();

  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'receipt'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wire' | 'cod'>('card');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDoc | null>(null);

  useEffect(() => {
    if (profile) {
      if (!customerName) setCustomerName(profile.displayName || '');
      if (!customerEmail) setCustomerEmail(profile.email || '');
      if (!customerPhone && profile.phone) setCustomerPhone(profile.phone);
      if (!shippingAddress && profile.shippingAddress) setShippingAddress(profile.shippingAddress);
    } else if (user) {
      if (!customerName) setCustomerName(user.displayName || '');
      if (!customerEmail) setCustomerEmail(user.email || '');
    }
  }, [profile, user, customerName, customerEmail, customerPhone, shippingAddress]);

  if (!cartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (
      customerName.trim().length < 2 ||
      !customerEmail.includes('@') ||
      customerPhone.trim().length < 5 ||
      shippingAddress.trim().length < 5
    ) {
      setErrorMsg('Please complete your name, email, phone number, and shipping address.');
      return;
    }

    setSubmitting(true);
    try {
      const order = await placeOrder({
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        paymentMethod,
        notes,
      });
      if (order) {
        setConfirmedOrder(order);
        setCheckoutStep('receipt');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const closeDrawer = () => {
    setCartOpen(false);
    if (checkoutStep === 'receipt') {
      setCheckoutStep('bag');
      setConfirmedOrder(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#00271E]/45 backdrop-blur-[2px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and checkout"
      onClick={closeDrawer}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#DEDCE2]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#DEDCE2] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl text-[#00271E]">
              {checkoutStep === 'bag'
                ? 'Shopping Bag'
                : checkoutStep === 'checkout'
                  ? 'Insured Checkout'
                  : 'Order Confirmed'}
            </h2>
            <p className="text-xs text-[#717975]">
              Complimentary armored courier delivery &amp; lab certification
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center border border-[#DEDCE2] text-[#00271E] hover:bg-[#EFEDF1] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {checkoutStep === 'receipt' && confirmedOrder ? (
            <div className="space-y-5 py-4">
              <div className="w-11 h-11 bg-[#00271E] text-white flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-sm font-medium text-[#00271E] tabular-nums">
                  Order #{confirmedOrder.orderNumber} Confirmed — Preparing Atelier Shipment
                </p>
                <p className="text-xs text-[#717975] mt-1.5 leading-relaxed">
                  Your order has been stored in your Gemstone client account. Our concierge will
                  send your GIA/AGL certificate dossier and insured tracking details shortly.
                </p>
              </div>
              <div className="border-t border-[#DEDCE2] pt-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#717975]">Recipient</span>
                  <span className="text-[#00271E] font-medium">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#717975]">Payment Method</span>
                  <span className="text-[#00271E] uppercase">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#717975]">Total Paid / Due</span>
                  <span className="font-mono font-medium text-[#00271E] tabular-nums">
                    ${confirmedOrder.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onViewAccountOrders();
                }}
                className="w-full py-3 bg-[#00271E] text-white text-xs font-medium uppercase tracking-[0.06em] hover:bg-[#143D33] cursor-pointer min-h-[44px]"
              >
                View Order in Account
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-serif text-2xl text-[#00271E]">Your bag is empty</p>
              <p className="text-xs text-[#717975]">
                Explore our certified loose gemstones or design a bespoke ring to begin.
              </p>
            </div>
          ) : checkoutStep === 'bag' ? (
            <div className="divide-y divide-[#DEDCE2]">
              {cart.map((item) => (
                <div key={item.cartKey} className="py-4 first:pt-0 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#00271E]">{item.title}</p>
                      <p className="text-xs text-[#717975] mt-0.5 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartKey)}
                      aria-label={`Remove ${item.title}`}
                      className="text-[#717975] hover:text-[#BA1A1A] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#DEDCE2]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.cartKey, -1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#EFEDF1] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-mono tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.cartKey, 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#EFEDF1] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="font-mono text-sm font-medium text-[#00271E] tabular-nums">
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="gemstone-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {errorMsg && (
                <div className="p-3 bg-[#FFDAD6] border border-[#BA1A1A] text-xs text-[#BA1A1A]">
                  {errorMsg}
                </div>
              )}

              <div>
                <label htmlFor="chk-name" className="block text-xs font-medium text-[#00271E] mb-1">
                  Recipient Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  maxLength={100}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E] min-h-[42px]"
                />
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-medium text-[#00271E] mb-1">
                  Email for Certificate &amp; Receipt
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  maxLength={160}
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E] min-h-[42px]"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-medium text-[#00271E] mb-1">
                  Contact Phone (Required for Signature Delivery)
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  maxLength={30}
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E] min-h-[42px]"
                />
              </div>

              <div>
                <label htmlFor="chk-addr" className="block text-xs font-medium text-[#00271E] mb-1">
                  Full Insured Shipping Address &amp; Postal Code
                </label>
                <textarea
                  id="chk-addr"
                  rows={2}
                  required
                  maxLength={300}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#00271E] mb-1.5">
                  Payment Preference
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ['card', 'Card'],
                      ['wire', 'Bank Wire'],
                      ['cod', 'Cash on Delivery'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setPaymentMethod(val)}
                      className={`py-2 px-2 text-xs font-medium border transition-colors cursor-pointer ${
                        paymentMethod === val
                          ? 'bg-[#00271E] text-white border-[#00271E]'
                          : 'bg-white text-[#00271E] border-[#DEDCE2]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="chk-notes" className="block text-xs font-medium text-[#00271E] mb-1">
                  Delivery / Gift Notes (Optional)
                </label>
                <input
                  id="chk-notes"
                  type="text"
                  maxLength={400}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Discrete outer packaging, preferred delivery day..."
                  className="w-full px-3 py-2.5 bg-[#FAF9FD] border border-[#DEDCE2] text-sm focus:outline-none focus:border-[#00271E]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && checkoutStep !== 'receipt' && (
          <div className="p-6 border-t border-[#DEDCE2] bg-[#FAF9FD] space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#717975]">
                <span>Insured Priority Delivery</span>
                <span className="text-[#00271E]">Complimentary</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-[#00271E] pt-1 border-t border-[#DEDCE2]">
                <span>Total</span>
                <span className="font-mono tabular-nums">${subtotal.toLocaleString()}</span>
              </div>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('checkout')}
                className="w-full py-3.5 px-5 bg-[#00271E] text-white text-xs font-medium uppercase tracking-[0.06em] hover:bg-[#143D33] transition-colors cursor-pointer min-h-[44px]"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="px-4 py-3 border border-[#DEDCE2] bg-white text-xs font-medium text-[#00271E] cursor-pointer min-h-[44px]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="gemstone-checkout-form"
                  disabled={submitting}
                  className="flex-1 py-3 px-5 bg-[#00271E] text-white text-xs font-medium uppercase tracking-[0.06em] hover:bg-[#143D33] transition-colors cursor-pointer min-h-[44px] disabled:opacity-50"
                >
                  {submitting ? 'Confirming Order...' : 'Place Verified Order'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
