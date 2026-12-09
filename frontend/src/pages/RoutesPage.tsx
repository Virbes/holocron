const routes = [
  { from: "/api/v1/health/ready", to: "backend" },
  { from: "/api/v1/auth/register", to: "backend  módulo auth" },
  { from: "/api/v1/auth/login", to: "backend  módulo auth" },
  { from: "/api/v1/auth/me", to: "backend  módulo auth" },
];

export function RoutesPage() {
  return (
    <>
      <header className="top">
        <div>
          <p className="eyebrow">mismo origen</p>
          <h1>Rutas</h1>
        </div>
      </header>
      <p className="lede">
        El cliente llama a <code>/api/v1</code>. Vite en desarrollo y nginx en producción reenvían ese
        prefijo al backend.
      </p>
      <ul className="cards">
        {routes.map((route) => (
          <li className="card" key={route.from}>
            <div className="card-head">
              <h2>{route.from}</h2>
            </div>
            <p className="detail">{route.to}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
