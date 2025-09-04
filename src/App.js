import { useState } from 'react';
import './App.css';

function App() {
  const [activeScreen, setActiveScreen] = useState('inicio');
  const [showLoginModal, setShowLoginModal] = useState(false);

  const showScreen = (screenId) => {
    setActiveScreen(screenId);
  };

  const handleLogin = (event) => {
    event.preventDefault();
    alert('¡Bienvenido de vuelta!');
    setShowLoginModal(false);
  };


  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="logo">
          <img src="images/claroshop.png" alt="Claroshop" className="header-logo" />
        </div>
        <button className="btn-ingresar" onClick={() => setShowLoginModal(true)}>Ingresar</button>
      </header>
      
      {/* Content */}
      <div className="app-content">
        {/* Home Screen */}
        <div className={`screen ${activeScreen === 'inicio' ? 'active' : ''}`}>
          {/* Card 1: Seguir Comprando */}
          <div className="home-card">
            <h3 className="home-card-title">Seguir Comprando</h3>
            <p className="home-card-description">
              Encuentra todos los productos que buscas en Sears.com.mx y Sanborns.com.mx con la misma calidad de siempre.
            </p>
            <div className="shopping-buttons">
              <button 
                className="shopping-btn"
                onClick={() => window.open('https://sears.com.mx', '_blank')}
              >
                <img src="images/sears.jpg" alt="Sears" className="shopping-btn-logo" />
              </button>
              <button 
                className="shopping-btn"
                onClick={() => window.open('https://www.sanborns.com.mx', '_blank')}
              >
                <img src="images/sanborns.jpg" alt="Sanborns" className="shopping-btn-logo" />
              </button>
            </div>
          </div>

          {/* Card 2: T1 para Negocios */}
          <div className="home-card">
            <div className="home-card-icon">
              <img src="images/T1.svg" alt="T1" className="t1-logo" />
            </div>
            <h3 className="home-card-title">Haz Crecer tu Negocio</h3>
            <p className="home-card-description">
              Descubre T1, la plataforma completa para vender en línea, gestionar envíos y hacer crecer tu empresa.
            </p>
            <button className="home-card-btn secondary" onClick={() => window.open('https://t1.com', '_blank')}>
              CONOCER T1
            </button>
          </div>
        </div>
        
        {/* Credito Screen */}
        <div className={`screen ${activeScreen === 'credito' ? 'active' : ''}`}>
          <div className="saldo-display">
            <div className="saldo-label">Saldo actual</div>
            <div className="saldo-amount">$3,066.98</div>
          </div>
          
          <div className="credito-options">
            <div className="credito-card" onClick={() => alert('Realizar pago')}>
              <div className="credito-icon">
                <img src="images/Realiza-pagos.png" alt="Pagar" className="credito-icon-img" />
              </div>
              <div className="credito-title">Pagar</div>
              <div className="credito-desc">Realiza tu pago mensual</div>
            </div>
            
            <div className="credito-card" onClick={() => alert('Ver movimientos')}>
              <div className="credito-icon">
                <img src="images/Consulta-tu-saldo.png" alt="Movimientos" className="credito-icon-img" />
              </div>
              <div className="credito-title">Movimientos</div>
              <div className="credito-desc">Consulta tu historial</div>
            </div>
            
            <div className="credito-card" onClick={() => alert('Estado de cuenta')}>
              <div className="credito-icon">
                <img src="images/Estados-de-cuenta.png" alt="Estado de Cuenta" className="credito-icon-img" />
              </div>
              <div className="credito-title">Estado de Cuenta</div>
              <div className="credito-desc">Descarga tu estado de cuenta</div>
            </div>
          </div>
          
          <button className="btn-pagar">¡Urgente! Realiza tu pago</button>
        </div>
        
        {/* T1 Screen */}
        <div className={`screen ${activeScreen === 't1' ? 'active' : ''}`}>
          <div className="t1-hero">
            <h2>T1 para tu Negocio</h2>
            <p>Haz crecer tu empresa con la plataforma digital más completa de México</p>
          </div>
          
          <div className="t1-services-title">
            <h3>Servicios del Ecosistema T1:</h3>
          </div>
          
          <div className="t1-features">
            <div className="t1-feature">
              <div className="t1-feature-icon">📦</div>
              <div className="t1-feature-content">
                <h3>T1 Envíos</h3>
                <p>Sistema inteligente de logística que conecta con +15 paqueterías. Cotiza, genera guías y rastrea todos tus envíos desde un solo lugar. Ahorra hasta 40% en costos de envío.</p>
              </div>
            </div>
            
            <div className="t1-feature">
              <div className="t1-feature-icon">💰</div>
              <div className="t1-feature-content">
                <h3>T1 Pagos</h3>
                <p>Procesa pagos con tarjetas, transferencias y efectivo. Sistema antifraude integrado y conciliación automática. Recibe tu dinero en 24 horas.</p>
              </div>
            </div>
            
            <div className="t1-feature">
              <div className="t1-feature-icon">🛍️</div>
              <div className="t1-feature-content">
                <h3>T1 Tienda</h3>
                <p>Tu tienda online lista en minutos. Vende simultáneamente en tu sitio web, Mercado Libre, Amazon y más marketplaces desde un solo inventario.</p>
              </div>
            </div>
          </div>
          
          <div className="t1-why-choose">
            <h3>¿Por qué elegir T1?</h3>
            <div className="t1-benefits">
              <div className="t1-benefit">
                <span className="t1-benefit-title">Todo integrado:</span>
                <span>Un solo login, una sola factura</span>
              </div>
              <div className="t1-benefit">
                <span className="t1-benefit-title">Sin mensualidades ocultas:</span>
                <span>Paga solo por lo que usas</span>
              </div>
              <div className="t1-benefit">
                <span className="t1-benefit-title">Soporte local:</span>
                <span>Equipo en México para ayudarte</span>
              </div>
              <div className="t1-benefit">
                <span className="t1-benefit-title">Crece sin límites:</span>
                <span>Desde 1 hasta 100,000 pedidos al mes</span>
              </div>
            </div>
          </div>
          
          <button className="btn-pagar" style={{marginTop: '30px'}} onClick={() => window.open('https://t1.com', '_blank')}>
            CONOCER MÁS SOBRE T1
          </button>
        </div>
        
        {/* Menu Screen */}
        <div className={`screen ${activeScreen === 'menu' ? 'active' : ''}`}>
          <ul className="menu-list">
            <li className="menu-item" onClick={() => setShowLoginModal(true)}>Iniciar sesión</li>
            <li className="menu-item" onClick={() => showScreen('pedidos')}>Mis pedidos</li>
            <li className="menu-item" onClick={() => showScreen('credito')}>Crédito</li>
            <li className="menu-item" onClick={() => alert('Facturación')}>Facturación</li>
            <li className="menu-item" onClick={() => alert('Políticas')}>Políticas</li>
          </ul>
        </div>
        
        {/* Pedidos Screen */}
        <div className={`screen ${activeScreen === 'pedidos' ? 'active' : ''}`}>
          <h2 style={{marginBottom: '20px'}}>Mis Pedidos</h2>
          
          <div className="pedido-card">
            <div className="pedido-header">
              <span className="pedido-numero">Pedido #12345</span>
              <span className="pedido-status">Entregado</span>
            </div>
            <div className="pedido-fecha">15 de enero, 2025</div>
          </div>
          
          <div className="pedido-card">
            <div className="pedido-header">
              <span className="pedido-numero">Pedido #12344</span>
              <span className="pedido-status" style={{color: '#FF9800'}}>En camino</span>
            </div>
            <div className="pedido-fecha">10 de enero, 2025</div>
          </div>
          
          <div className="pedido-card">
            <div className="pedido-header">
              <span className="pedido-numero">Pedido #12343</span>
              <span className="pedido-status">Entregado</span>
            </div>
            <div className="pedido-fecha">5 de enero, 2025</div>
          </div>
        </div>
      </div>
      
      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <div className={`nav-item ${activeScreen === 'inicio' ? 'active' : ''}`} onClick={() => showScreen('inicio')}>
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" className="nav-logo-svg">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          <div className="nav-label">Inicio</div>
        </div>
        <div className={`nav-item ${activeScreen === 'credito' ? 'active' : ''}`} onClick={() => showScreen('credito')}>
          <div className="nav-icon">
            <img src="images/credito.png" alt="Crédito" className="nav-logo" />
          </div>
          <div className="nav-label">Crédito</div>
        </div>
        <div className={`nav-item ${activeScreen === 't1' ? 'active' : ''}`} onClick={() => showScreen('t1')}>
          <div className="nav-icon">
            <img src="images/T1.svg" alt="T1" className="nav-logo" />
          </div>
          <div className="nav-label">T1</div>
        </div>
        <div className={`nav-item ${activeScreen === 'menu' ? 'active' : ''}`} onClick={() => showScreen('menu')}>
          <div className="nav-icon">☰</div>
          <div className="nav-label">Menú</div>
        </div>
      </nav>

      
      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal active">
          <div className="modal-content">
            <h2 className="modal-title">Iniciar Sesión</h2>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">Correo electrónico</label>
                <input type="email" className="form-input" placeholder="tu@email.com" required />
              </div>
              <div className="form-group">
                <label className="form-label">Contraseña</label>
                <input type="password" className="form-input" placeholder="••••••••" required />
              </div>
              <button type="submit" className="btn-login">Ingresar</button>
              <button type="button" className="btn-close" onClick={() => setShowLoginModal(false)}>Cancelar</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;