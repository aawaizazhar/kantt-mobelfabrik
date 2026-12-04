import { CopenhagenClock } from './CopenhagenClock';

export function TopStrip() {
  return (
    <div className="strip">
      <span>Catalogue <b>Nº 07</b>: Winter 2025/26</span>
      <span>Bredgade 24 · 1260 København K</span>
      <span>CPH <b id="cph"><CopenhagenClock /></b></span>
    </div>
  );
}
