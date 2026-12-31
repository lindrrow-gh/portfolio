"use client";

import { useState } from "react";

const inputs = ["Vocal", "Guitar", "Keys", "Drums"];
const outputs = ["Main", "Stage", "Record", "Stream"];
const opening = ["0-0", "0-1", "1-0", "2-2", "3-0"];

export function ShowfileDemo() {
  const [routes, setRoutes] = useState<string[]>(opening);
  const [saved, setSaved] = useState<string[] | null>(null);
  const [message, setMessage] = useState("Tap the grid to route sound");

  const matchesSaved =
    saved !== null &&
    saved.length === routes.length &&
    saved.every((route) => routes.includes(route));

  function toggle(route: string) {
    setRoutes((current) =>
      current.includes(route)
        ? current.filter((item) => item !== route)
        : [...current, route],
    );
    setMessage(
      saved ? "Changed since you saved" : "Now save it, then change it",
    );
  }

  return (
    <div aria-label="Showfile demo" className="demo" role="group">
      <table className="matrix">
        <thead>
          <tr>
            <td />
            {outputs.map((output) => (
              <th key={output} scope="col">
                {output}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {inputs.map((input, row) => (
            <tr key={input}>
              <th scope="row">{input}</th>
              {outputs.map((output, column) => {
                const route = `${row}-${column}`;
                return (
                  <td key={output}>
                    <button
                      aria-label={`${input} to ${output}`}
                      aria-pressed={routes.includes(route)}
                      onClick={() => toggle(route)}
                      style={{ transitionDelay: `${(row + column) * 25}ms` }}
                      type="button"
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="demo-actions">
        <button
          className="button"
          onClick={() => {
            setSaved(routes);
            setMessage("Showfile saved");
          }}
          type="button"
        >
          Save showfile
        </button>
        <button
          className="link-button"
          disabled={saved === null || matchesSaved}
          onClick={() => {
            if (!saved) return;
            setRoutes(saved);
            setMessage("Back exactly as you saved it");
          }}
          type="button"
        >
          Reload it
        </button>
        <p role="status">{message}</p>
      </div>
    </div>
  );
}
