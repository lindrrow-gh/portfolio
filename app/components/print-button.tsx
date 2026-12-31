"use client";

export function PrintButton() {
  return (
    <button className="button" onClick={() => window.print()} type="button">
      Print or save as PDF
    </button>
  );
}
