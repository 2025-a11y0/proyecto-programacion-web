// src/pages/local/EditarPerfil.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { rutaLocal } from '../../routes/localRoutes';

export default function EditarPerfil() {
  const navigate = useNavigate();
  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      
      {/* RUTA Y TÍTULO DE LA PÁGINA */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>
          Local › Perfil del local › <span style={{ color: '#555' }}>Editar</span>
        </div>
        <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 'bold', color: '#111' }}>
          Editar perfil del local
        </h1>
      </div>

      {/* CONTENEDOR BLANCO PRINCIPAL */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        border: '1px solid #eaeaea',
        padding: '30px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
      }}>
        
        {/* REJILLA DE 2 COLUMNAS (FORMULARIO A LA IZQUIERDA, LOGOTIPO A LA DERECHA) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '30px' }}>
          
          {/* COLUMNA IZQUIERDA: CAMPOS Y FOTOGRAFÍAS */}
          <div>
            
            {/* NOMBRE COMERCIAL Y UBICACIÓN */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#666', letterSpacing: '0.5px' }}>
                  NOMBRE COMERCIAL
                </label>
                <input 
                  type="text" 
                  defaultValue="Cafetería Central" 
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    marginTop: '6px',
                    borderRadius: '8px',
                    border: '1px solid #e0e0e0',
                    boxSizing: 'border-box',
                    fontSize: '14px'
                  }} 
                />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#666', letterSpacing: '0.5px' }}>
                  UBICACIÓN EN EL CAMPUS
                </label>
                <input 
                  type="text" 
                  defaultValue="Pabellón A, primer piso" 
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    marginTop: '6px',
                    borderRadius: '8px',
                    border: '1px solid #e0e0e0',
                    boxSizing: 'border-box',
                    fontSize: '14px'
                  }} 
                />
              </div>
            </div>

            {/* DESCRIPCIÓN */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#666', letterSpacing: '0.5px' }}>
                DESCRIPCIÓN
              </label>
              <textarea 
                rows="4" 
                defaultValue="Desayunos, menú del día y café pasado. Atendemos pedidos anticipados desde las 07:00 con recojo en el mostrador principal del pabellón A."
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  marginTop: '6px',
                  borderRadius: '8px',
                  border: '1px solid #e0e0e0',
                  boxSizing: 'border-box',
                  fontFamily: 'inherit',
                  fontSize: '14px',
                  resize: 'none'
                }} 
              />
              <div style={{ fontSize: '12px', color: '#888', marginTop: '6px' }}>
                Máximo 240 caracteres. Van 168.
              </div>
            </div>

            {/* CORREO Y TELÉFONO */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#666', letterSpacing: '0.5px' }}>
                  CORREO DE CONTACTO
                </label>
                <input 
                  type="email" 
                  defaultValue="cafeteriacentral@ulima.edu.pe" 
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    marginTop: '6px',
                    borderRadius: '8px',
                    border: '1px solid #e0e0e0',
                    boxSizing: 'border-box',
                    fontSize: '14px'
                  }} 
                />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#666', letterSpacing: '0.5px' }}>
                  TELÉFONO
                </label>
                <input 
                  type="text" 
                  defaultValue="945 112 330" 
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    marginTop: '6px',
                    borderRadius: '8px',
                    border: '1px solid #e0e0e0',
                    boxSizing: 'border-box',
                    fontSize: '14px'
                  }} 
                />
              </div>
            </div>

            {/* FOTOGRAFÍAS DEL LOCAL */}
            <div>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#666', letterSpacing: '0.5px' }}>
                FOTOGRAFÍAS DEL LOCAL
              </label>
              
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px', alignItems: 'center' }}>
                
                {/* Foto 1 con botón de eliminar */}
                <div style={{ position: 'relative', width: '90px', height: '65px' }}>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '8px',
                    backgroundColor: '#f5eee9',
                    backgroundImage: 'repeating-linear-gradient(45deg, #ebdcd3 0, #ebdcd3 1px, transparent 0, transparent 50%)',
                    backgroundSize: '10px 10px'
                  }} />
                  <button type="button" style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    backgroundColor: '#d32f2f',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                  }}>
                    ✕
                  </button>
                </div>

                {/* Foto 2 */}
                <div style={{
                  width: '90px',
                  height: '65px',
                  borderRadius: '8px',
                  backgroundColor: '#f5eee9',
                  backgroundImage: 'repeating-linear-gradient(45deg, #ebdcd3 0, #ebdcd3 1px, transparent 0, transparent 50%)',
                  backgroundSize: '10px 10px'
                }} />

                {/* Cuadro para Agregar foto (+) */}
                <div style={{
                  width: '90px',
                  height: '65px',
                  borderRadius: '8px',
                  border: '2px dashed #e0e0e0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#d32f2f',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  backgroundColor: 'white'
                }}>
                  +
                </div>

              </div>
            </div>

          </div>

          {/* COLUMNA DERECHA: LOGOTIPO Y ADVERTENCIA */}
          <div>
            <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#666', letterSpacing: '0.5px' }}>
              LOGOTIPO
            </label>

            {/* Muestra del logo */}
            <div style={{
              width: '100%',
              height: '180px',
              borderRadius: '12px',
              backgroundColor: '#f5eee9',
              backgroundImage: 'repeating-linear-gradient(45deg, #ebdcd3 0, #ebdcd3 1px, transparent 0, transparent 50%)',
              backgroundSize: '12px 12px',
              marginTop: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#a0887e',
              fontSize: '13px',
              fontStyle: 'italic'
            }}>
              logotipo 1:1
            </div>

            {/* Botón Cambiar logotipo */}
            <button type="button" style={{
              width: '100%',
              marginTop: '12px',
              padding: '10px',
              backgroundColor: 'white',
              border: '1px solid #d32f2f',
              color: '#d32f2f',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '13px',
              cursor: 'pointer'
            }}>
              Cambiar logotipo
            </button>

            {/* Alerta amarilla de cambios sin guardar */}
            <div style={{
              marginTop: '20px',
              backgroundColor: '#fff8e1',
              border: '1px solid #ffe082',
              borderRadius: '8px',
              padding: '12px 14px',
              fontSize: '12px',
              color: '#8d6e63',
              lineHeight: '1.4'
            }}>
              Tienes cambios sin guardar en la descripción y en la galería.
            </div>

          </div>

        </div>

        {/* BOTONES INFERIORES (CANCELAR Y GUARDAR) */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '16px',
          marginTop: '30px',
          paddingTop: '20px'
        }}>
          <button 
            type="button" 
            onClick={() => navigate(rutaLocal('perfil'))}
            style={{
              padding: '10px 28px',
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '14px',
              color: '#333'
            }}
          >
            Cancelar
          </button>
          
          <button 
            type="button" 
            style={{
              backgroundColor: '#d32f2f',
              color: 'white',
              padding: '10px 28px',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '14px'
            }}
          >
            Guardar cambios
          </button>
        </div>

      </div>

    </div>
  );
}
