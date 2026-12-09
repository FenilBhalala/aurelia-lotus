import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

function CartDrawer({ isOpen, onClose, cartItems, onUpdateQty, onRemoveItem }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col justify-between border-l border-white/15 bg-[#0F060A] p-6 text-white shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <ShoppingBag size={18} className="text-[#E5C46B]" />
              <h3 className="font-display text-xl tracking-wider">
                Shopping Bag
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-[#E5C46B] hover:text-[#E5C46B]"
            >
              <X size={17} />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="mt-20 text-center">
              <p className="font-display text-2xl text-white/80">
                Your bag is empty
              </p>
              <p className="mt-2 text-xs text-white/50">
                Add any botanical extrait from the collection below.
              </p>
            </div>
          ) : (
            <div className="mt-5 max-h-[62vh] space-y-4 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <img
                    src={item.bottleImage || item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl bg-black/50 object-contain p-1 mix-blend-screen"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-lg text-white">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-white/55">
                          {item.selectedSize} · ₹{item.unitPrice} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label="Remove item"
                        className="text-white/40 transition-colors hover:text-rose-400"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/30 px-2.5 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          aria-label="Decrease quantity"
                          className="text-white/70 hover:text-[#E5C46B]"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="min-w-[16px] text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          aria-label="Increase quantity"
                          className="text-white/70 hover:text-[#E5C46B]"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span className="font-display text-lg text-[#E5C46B]">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-white/10 pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-white/70">
                Subtotal
              </span>
              <span className="font-display text-3xl text-[#E5C46B]">
                ₹{subtotal}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#E5C46B] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#28000A] transition-transform hover:scale-[1.01]"
            >
              Checkout <ArrowRight size={15} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;