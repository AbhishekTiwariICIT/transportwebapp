import "../CSS/dashboard.css";

export default function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>

      <div className="stats">
        <div className="stat">TOTAL BUSES <span>21</span></div>
        <div className="stat">TOTAL STUDENTS <span>0</span></div>
        <div className="stat">TOTAL DRIVERS <span>0</span></div>
        <div className="stat">TOTAL CONDUCTORS <span>0</span></div>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Bus</th>
              <th>Registration</th>
              <th>Route</th>
              <th>KM</th>
              <th>Stops</th>
              <th>Driver</th>
              <th>GPS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>BUS-01</td>
              <td>UP32AB3001</td>
              <td>R-301 Alambagh - Charbagh</td>
              <td>18</td>
              <td>2 Stops</td>
              <td>Ramesh Kumar</td>
              <td>GPS-3001</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
