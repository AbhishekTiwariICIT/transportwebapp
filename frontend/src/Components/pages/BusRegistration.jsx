import "../CSS/Bus.css";
import { useState } from "react";

export default function BusRegistration() {
  const [stops, setStops] = useState([{ name: "" }]);

  const addStop = () => setStops([...stops, { name: "" }]);
  const removeStop = (i) => setStops(stops.filter((_, idx) => idx !== i));

  return (
    <div className="page">
      <h1>Bus Registration</h1>

      <section className="card">
        <h3>Bus Information</h3>
        <div className="grid-3">
          <input placeholder="Bus Number" />
          <input placeholder="Registration Number" />
          <input placeholder="Seating Capacity" />
          <input className="full" placeholder="GPS Device ID" />
        </div>
      </section>

      <section className="card">
        <h3>Route Details</h3>
        <div className="grid-3">
          <input placeholder="Route Number" />
          <input placeholder="Route Name" />
          <input placeholder="Total Distance (KM)" />
        </div>

        {stops.map((_, i) => (
          <div className="stop-row" key={i}>
            <input placeholder="Stop Name" />
            <button onClick={() => removeStop(i)}>🗑</button>
          </div>
        ))}

        <button className="link" onClick={addStop}>+ Add Stop</button>
      </section>

      <section className="card">
        <h3>Driver Details</h3>
        <div className="grid-2">
          <input placeholder="Driver Name" />
          <input placeholder="Driver Mobile" />
        </div>
      </section>

      <button className="primary">Save Bus</button>
    </div>
  );
}
