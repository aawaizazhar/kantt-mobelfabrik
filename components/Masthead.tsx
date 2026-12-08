import React from 'react';

export function Masthead() {
  return (
    <div className="wrap masthead">
      <h1 className="mast" aria-label="KANT Møbelfabrik — Copenhagen Furniture Workshop">
        <span className="ml"><i>K</i></span>
        <span className="ml"><i>A</i></span>
        <span className="ml"><i>N</i></span>
        <span className="ml"><i>T</i></span>
      </h1>
      <div className="mast-meta">
        <span className="mono">Møbelfabrik, København</span>
        <span className="mono">Est. 1987 · Cat. Nº 07</span>
        <span className="mono">Eleven pieces, revised slowly.</span>
      </div>
    </div>
  );
}
