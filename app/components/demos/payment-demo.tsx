"use client";

import { useEffect, useRef, useState } from "react";

const OPENING_BALANCE = 500;
const PRICE = 50;

type Status = "ready" | "sending" | "paid";

export function PaymentDemo() {
  const [taps, setTaps] = useState(0);
  const [status, setStatus] = useState<Status>("ready");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function pay() {
    setTaps((count) => count + 1);

    // The guard: only a payment that hasn't started can start.
    if (status !== "ready") return;

    setStatus("sending");
    timer.current = setTimeout(() => setStatus("paid"), 1800);
  }

  function reset() {
    clearTimeout(timer.current);
    setTaps(0);
    setStatus("ready");
  }

  const balance = status === "paid" ? OPENING_BALANCE - PRICE : OPENING_BALANCE;

  return (
    <div aria-label="Single payment demo" className="demo" role="group">
      <div className="demo-bar">
        <p>Wallet</p>
      </div>
      <p className="balance">
        <span>Balance</span>
        <strong key={balance}>₱{balance}.00</strong>
      </p>
      <dl className="tally">
        <div>
          <dt>Your taps</dt>
          <dd>{taps}</dd>
        </div>
        <div>
          <dt>Payments sent</dt>
          <dd>{status === "ready" ? 0 : 1}</dd>
        </div>
      </dl>
      <div className="demo-actions">
        <button
          className="button pay-button"
          data-sending={status === "sending"}
          onClick={pay}
          type="button"
        >
          Pay ₱{PRICE}
        </button>
        {status === "paid" && (
          <button className="link-button" onClick={reset} type="button">
            Start again
          </button>
        )}
        <p role="status">
          {status === "ready" && "Ready"}
          {status === "sending" && "Sending one payment"}
          {status === "paid" && "Paid once"}
        </p>
      </div>
    </div>
  );
}
