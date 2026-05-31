import React from 'react';

/**
 * Componente puro (Stateless) para mostrar los datos de una denuncia.
 * Recibe la información exclusivamente a través de 'props', favoreciendo la reutilización.
 */
const DenunciaCard = ({ denuncia }) => {
  return (
    <div style={{ borderLeft: '5px solid #2E5BFF', padding: '15px', background: '#f9f9f9', marginBottom: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#2E5BFF' }}>Radicado: {denuncia.idRadicado}</h4>
      <p style={{ margin: '5px 0' }}><strong>Tipo de irregularidad:</strong> {denuncia.tipo}</p>
      <p style={{ margin: '5px 0' }}><strong>Descripción:</strong> {denuncia.descripcion}</p>
    </div>
  );
};

export default DenunciaCard;