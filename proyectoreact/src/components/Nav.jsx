import '../styles/Nav.css'
import chevignonLogo from '../assets/chevignonLogo.png'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { ShoppingCart, Search, Users, Package } from "lucide-react";  // ← agrego iconos admin
import { US, CO, EC } from 'country-flag-icons/react/3x2';
import { useState, useRef, useEffect } from 'react';

const countries = [
  { code: 'CO', label: 'Colombia', Flag: CO },
  { code: 'US', label: 'Estados Unidos', Flag: US },
  { code: 'EC', label: 'Ecuador', Flag: EC },
];

function NavVar({ tipoUsuario }) {  // ← recibe el tipo de usuario

  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (country) => {
    setSelectedCountry(country);
    setDropdownOpen(false);
  };

  const { Flag: SelectedFlag } = selectedCountry;

  return (
    <nav className="navbar navbar-expand-lg position-fixed top-0 start-0 w-100" id='Nav-Var'>
      <div className="container-fluid px-4">
        <a className="navbar-brand" href="#">
          <img src={chevignonLogo} alt="Chevignon Logo" id='Imgchevignon' />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarMenu">
          <div className="navbar-nav gap-lg-4 gap-2 py-2 py-lg-0">
            <a href="#" className="nav-link" id='a1'>Nuevo</a>
            <a href="#" className="nav-link">Hombre</a>
            <a href="#" className="nav-link">Mujer</a>
            <a href="#" className="nav-link">Niños</a>

            {/* ← Solo aparecen si es Admin */}
            {tipoUsuario === "Admin" && (
              <a href="/proveedores" className="nav-link text-primary fw-bold">
                <Package size={16} className="me-1" />
                Proveedores
              </a>
            )}
            {tipoUsuario === "Admin" && (
              <a href="/usuarios" className="nav-link text-primary fw-bold">
                <Users size={16} className="me-1" />
                Usuarios
              </a>
            )}
          </div>

          <div className="d-flex gap-3 ms-lg-4">
            <button className="btn p-0 border-0 bg-transparent" aria-label="Buscar">
              <Search size={22} style={{ cursor: 'pointer' }} />
              <input className='rounded-3 ms-2' type="text" />
            </button>
            <button className="btn p-0 border-0 bg-transparent" aria-label="Carrito de compras">
              <ShoppingCart size={22} style={{ cursor: 'pointer' }} />
            </button>
          </div>

          <div className="position-relative ms-3" ref={dropdownRef}>
            <SelectedFlag
              onClick={() => setDropdownOpen(!dropdownOpen)}
              style={{ cursor: 'pointer', borderRadius: '100px', width: '40px' }}
            />
            {dropdownOpen && (
              <div
                className="position-absolute bg-white shadow rounded-3 py-2"
                style={{ top: '50px', right: 0, minWidth: '170px', zIndex: 9999 }}
              >
                {countries.map((country) => {
                  const { Flag } = country;
                  return (
                    <div
                      key={country.code}
                      onClick={() => handleSelect(country)}
                      className="d-flex align-items-center gap-2 px-3 py-2"
                      style={{
                        cursor: 'pointer',
                        backgroundColor: selectedCountry.code === country.code ? '#f0f0f0' : 'transparent',
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f5f5f5'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor =
                        selectedCountry.code === country.code ? '#f0f0f0' : 'transparent'}
                    >
                      <Flag style={{ width: '28px', borderRadius: '4px' }} />
                      <span style={{ fontSize: '14px', color: '#333' }}>{country.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavVar;

