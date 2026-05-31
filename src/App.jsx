import React, { useState } from 'react';
import DenunciaForm from './components/DenunciaForm';
import DenunciaCard from './components/DenunciaCard';

/**
 * Componente principal (AppLayout) que gestiona el estado global de las denuncias
 * e inyecta los datos a los componentes hijos.
 */
function App() {
  // Estado inicializado como un Array vacío
  const [denuncias, setDenuncias] = useState([]);

  // Función delegada al componente hijo para actualizar el estado
  const agregarDenuncia = (nuevaDenuncia) => {
    setDenuncias([...denuncias, nuevaDenuncia]);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'Arial, sans-serif', padding: '0 20px' }}>
      <h1 style={{ textAlign: 'center', color: '#2E5BFF', borderBottom: '2px solid #eee', paddingBottom: '20px' }}>
        Plataforma de Denuncias Ciudadanas
      </h1>
      
      {/* Componente que captura los datos */}
      <DenunciaForm onAddDenuncia={agregarDenuncia} />

      {/* Área de renderizado dinámico de la información */}
      <h2 style={{ marginTop: '40px', color: '#4F4F4F' }}>
        Panel de Seguimiento ({denuncias.length} radicadas)
      </h2>
      
      {denuncias.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888', fontStyle: 'italic' }}>
          No hay denuncias registradas en esta sesión.
        </p>
      ) : (
        denuncias.map((denuncia) => (
          <DenunciaCard key={denuncia.idRadicado} denuncia={denuncia} />
        ))
      )}
    </div>
  );
}

export default App;