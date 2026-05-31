import React, { useState } from 'react';

/**
 * Componente controlado para el registro de denuncias.
 * Cumple con el estándar de única responsabilidad (SRP) manejando su propio estado.
 */
const DenunciaForm = ({ onAddDenuncia }) => {
  const [tipo, setTipo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación de generación de ID único para el radicado
    const nuevaDenuncia = {
      idRadicado: 'RAD-' + Math.floor(Math.random() * 10000),
      tipo,
      descripcion
    };
    onAddDenuncia(nuevaDenuncia);
    
    // Limpiar el formulario tras el envío
    setTipo('');
    setDescripcion('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '20px', background: '#fff' }}>
      <h3 style={{ color: '#4F4F4F' }}>Registrar Nueva Denuncia</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Tipo de Denuncia: </label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)} required style={{ width: '100%', padding: '8px' }}>
          <option value="">Seleccione una opción...</option>
          <option value="Corrupcion">Corrupción</option>
          <option value="Via en mal estado">Vía en mal estado</option>
          <option value="Elefante Blanco">Elefante Blanco</option>
        </select>
      </div>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Descripción de los hechos: </label>
        <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required rows="3" style={{ width: '100%', padding: '8px' }} />
      </div>
      
      <button type="submit" style={{ background: '#2E5BFF', color: '#fff', padding: '10px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}>
        Enviar Denuncia
      </button>
    </form>
  );
};

export default DenunciaForm;