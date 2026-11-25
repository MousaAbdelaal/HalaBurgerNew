"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Minus, Plus, ShoppingBag, Store, Trash2, Truck, X } from "lucide-react";
import { BRANCHES, COPY, type Lang, type MenuItem } from "@/data/halaburger";

export interface CartEntry {
  key: string;
  item: MenuItem;
  isCombo: boolean;
  extraSauce: boolean;
  unitPrice: number;
  quantity: number;
}

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  items: CartEntry[];
  fulfillment: "pickup" | "delivery";
  onChangeFulfillment: (mode: "pickup" | "delivery") => void;
  selectedBranchId: string;
  onSelectBranchId: (id: string) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onClearCart: () => void;
}

export function OrderDrawer({
  open,
  onClose,
  lang,
  items,
  fulfillment,
  onChangeFulfillment,
  selectedBranchId,
  onSelectBranchId,
  onUpdateQty,
  onClearCart,
}: OrderDrawerProps) {
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const subtotal = items.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0);
  const cashbackReward = (subtotal * 0.15).toFixed(2);

  const handleCheckout = () => {
    const code = `HLB-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(code);
    onClearCart();
  };

  const closeAll = () => {
    setOrderNumber(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: lang === "ar" ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: lang === "ar" ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EEEEEE] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#D99B00]" />
                <h2 className="text-base font-black uppercase tracking-wider text-[#111111]">
                  {COPY.cart.title[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeAll}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAFAFA] text-[#333333] hover:bg-[#EEEEEE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-[#EEEEEE] bg-[#FFFCF2] px-6 py-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onChangeFulfillment("pickup")}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full border py-2.5 text-xs font-black uppercase tracking-wider transition ${
                    fulfillment === "pickup"
                      ? "border-[#111111] bg-[#FDBE13] text-[#111111]"
                      : "border-[#DDDDDD] bg-white text-[#555555]"
                  }`}
                >
                  <Store className="h-3.5 w-3.5" />
                  <span>{COPY.cart.pickup[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeFulfillment("delivery")}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full border py-2.5 text-xs font-black uppercase tracking-wider transition ${
                    fulfillment === "delivery"
                      ? "border-[#111111] bg-[#FDBE13] text-[#111111]"
                      : "border-[#DDDDDD] bg-white text-[#555555]"
                  }`}
                >
                  <Truck className="h-3.5 w-3.5" />
                  <span>{COPY.cart.delivery[lang]}</span>
                </button>
              </div>

              {fulfillment === "pickup" && (
                <select
                  value={selectedBranchId}
                  onChange={(e) => onSelectBranchId(e.target.value)}
                  className="mt-2.5 w-full rounded-xl border border-[#DDDDDD] bg-white px-3 py-2 text-xs font-bold text-[#111111]"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.zone[lang]} — {b.name[lang]}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderNumber ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <h3 className="mt-4 text-xl font-black uppercase text-[#111111]">
                    {COPY.cart.confirmedTitle[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-[#666666]">
                    {COPY.cart.confirmedBody[lang]}{" "}
                    <span className="font-black text-[#111111]">{orderNumber}</span>
                  </p>
                  <button
                    type="button"
                    onClick={closeAll}
                    className="mt-6 rounded-full bg-[#111111] px-6 py-3 text-xs font-black uppercase tracking-wider text-[#FDBE13]"
                  >
                    {lang === "ar" ? "العودة للقائمة" : "Back to Menu"}
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-[#777777]">
                  <ShoppingBag className="h-12 w-12 text-zinc-300" />
                  <p className="mt-3 max-w-xs text-sm">{COPY.cart.empty[lang]}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((entry) => (
                    <div
                      key={entry.key}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#EEEEEE] bg-[#FAFAFA] p-3.5"
                    >
                      <div>
                        <h4 className="text-sm font-extrabold uppercase text-[#111111]">
                          {entry.item.name[lang]}
                        </h4>
                        <p className="mt-0.5 text-[11px] text-[#666666]">
                          {entry.isCombo
                            ? lang === "ar"
                              ? "وجبة كاملة"
                              : "Meal Combo"
                            : lang === "ar"
                              ? "ساندويتش فقط"
                              : "Single"}
                          {entry.extraSauce
                            ? lang === "ar"
                              ? " • + صوص هلا"
                              : " • + Hala Sauce"
                            : ""}
                        </p>
                        <div className="mt-1 text-xs font-black text-[#9A6F00]">
                          {entry.unitPrice * entry.quantity} {COPY.menu.sar[lang]}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 rounded-full border border-[#EEEEEE] bg-white p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, -1)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAFAFA] text-[#111111]"
                        >
                          {entry.quantity === 1 ? (
                            <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="min-w-5 text-center text-xs font-black">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, 1)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && !orderNumber && (
              <div className="border-t border-[#EEEEEE] bg-white p-6">
                <div className="flex items-center justify-between text-xs font-semibold text-[#9A6F00]">
                  <span>{COPY.cart.cashbackHint[lang]}</span>
                  <span className="font-black">
                    +{cashbackReward} {COPY.menu.sar[lang]}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#666666]">{COPY.cart.subtotal[lang]}</span>
                  <span className="text-xl font-black text-[#111111]">
                    {subtotal} {COPY.menu.sar[lang]}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-4 w-full rounded-full bg-[#FDBE13] py-3.5 text-xs font-black uppercase tracking-wider text-[#111111] shadow-lg shadow-[#FDBE13]/25 transition hover:bg-[#e5aa09]"
                >
                  {COPY.cart.checkout[lang]}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
