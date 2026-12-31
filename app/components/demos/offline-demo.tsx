"use client";

import { useEffect, useState } from "react";

const products = [
  { name: "Rice, 1 kg", price: 52 },
  { name: "Instant coffee", price: 12 },
  { name: "Canned sardines", price: 28 },
  { name: "Soap bar", price: 24 },
];

interface Sale {
  id: number;
  name: string;
  price: number;
  synced: boolean;
}

export function OfflineDemo() {
  const [online, setOnline] = useState(false);
  const [nextId, setNextId] = useState(2);
  const [sales, setSales] = useState<Sale[]>([
    { id: 1, ...products[0], synced: false },
  ]);
  const waiting = sales.filter((sale) => !sale.synced).length;

  useEffect(() => {
    if (!online || waiting === 0) return;

    // Send the queue one sale at a time, oldest first.
    const timer = setTimeout(() => {
      setSales((current) => {
        const oldest = current.findLast((sale) => !sale.synced);
        return current.map((sale) =>
          sale === oldest ? { ...sale, synced: true } : sale,
        );
      });
    }, 450);
    return () => clearTimeout(timer);
  }, [online, waiting]);

  function recordSale() {
    const product = products[(nextId - 1) % products.length];
    setSales((current) => {
      const next = [{ id: nextId, ...product, synced: false }, ...current];
      // Only four fit on screen. Never drop a sale that is still waiting.
      return next.filter((sale, index) => index < 4 || !sale.synced);
    });
    setNextId((id) => id + 1);
  }

  return (
    <div aria-label="Offline sales demo" className="demo" role="group">
      <div className="demo-bar">
        <p>Sales</p>
        <button
          aria-checked={online}
          className="switch"
          onClick={() => setOnline((value) => !value)}
          role="switch"
          type="button"
        >
          <span aria-hidden="true" className="switch-track" />
          Internet
        </button>
      </div>
      <ul className="sales">
        {sales.map((sale) => (
          <li key={sale.id}>
            <span>{sale.name}</span>
            <span>₱{sale.price}</span>
            <span className="sale-status" data-synced={sale.synced}>
              {sale.synced ? "Synced" : "Saved on phone"}
            </span>
          </li>
        ))}
      </ul>
      <div className="demo-actions">
        <button
          className="button"
          disabled={waiting >= 4}
          onClick={recordSale}
          type="button"
        >
          Record a sale
        </button>
        <p role="status">
          {waiting === 0
            ? "Everything is synced"
            : online
              ? `Syncing ${waiting}`
              : waiting >= 4
                ? "Turn the internet on to sync"
                : `${waiting} waiting for internet`}
        </p>
      </div>
    </div>
  );
}
