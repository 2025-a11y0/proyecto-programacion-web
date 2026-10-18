// src/pages/local/PerfilLocal.jsx
import { useNavigate } from 'react-router-dom';
import { rutaLocal } from '../../routes/localRoutes';

export default function PerfilLocal() {
  const navigate = useNavigate();
  return (
<>
              <div className="page-head">
                <div>
                  <div className="crumb">Local › Perfil del local</div>
                  <h1 className="page-title">Perfil del local</h1>
                </div>
                
                <button className="btn-edit" onClick={() => navigate(rutaLocal('editar'))}>
                  Editar perfil
                </button>
              </div>

              <div className="profile">
                <div className="card">
                  <div className="stripe cover">foto de portada del local</div>

                  <div className="card-body">
                    <div className="biz">
                      <div className="stripe logo"></div>
                      <div>
                        <div className="biz-name-row">
                          <h2 className="biz-name">Cafetería Central</h2>
                          <span className="badge open">Abierto</span>
                          <span className="badge pub">Publicado en el directorio</span>
                        </div>
                        <p className="biz-meta">
                          Pabellón A, primer piso · Sede Monterrico · RUC 20512345678
                        </p>
                        <p className="biz-desc">
                          Desayunos, menú del día y café pasado. Atendemos pedidos anticipados
                          desde las 07:00 con recojo en el mostrador principal del pabellón A.
                        </p>
                      </div>
                    </div>

                    <div className="gallery">
                      <div className="stripe"></div>
                      <div className="stripe"></div>
                      <div className="stripe"></div>
                      <div className="stripe">galería del local</div>
                    </div>

                    <div className="meta">
                      <div>
                        <span className="meta-label">CORREO</span>
                        <span className="meta-value">cafeteriacentral@ulima.edu.pe</span>
                      </div>
                      <div>
                        <span className="meta-label">TELÉFONO</span>
                        <span className="meta-value">945 112 330</span>
                      </div>
                      <div>
                        <span className="meta-label">PREPARACIÓN PROMEDIO</span>
                        <span className="meta-value">12 minutos</span>
                      </div>
                      <div>
                        <span className="meta-label">CALIFICACIÓN</span>
                        <span className="meta-value">4.6 · 128 calificaciones</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
  );
}
