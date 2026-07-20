import { QRCodeSVG } from 'qrcode.react';

export default function PrintLabel({ producto }) {
    if (!producto) return null;

    const urlQR = `${window.location.origin}/producto/${producto.id}`;

    return (
        <div>
            {/* 1. BOTÓN (Visible en tu pantalla web) */}
            <button
                onClick={() => window.print()}
                className="flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition font-medium"
            >
                Imprimir Etiqueta
            </button>

            {/* 2. ESTILOS INYECTADOS DIRECTAMENTE (El truco mágico) */}
            <style>
                {`
          /* Ocultamos el ticket en tu pantalla normal */
          #ticket-imprimible {
            display: none;
          }

          /* Instrucciones EXCLUSIVAS para la impresora */
          @media print {
            /* Quitamos márgenes de la hoja */
            @page { 
              margin: 0; 
            }
            
            /* Ocultamos absolutamente toda tu interfaz web */
            body { 
              visibility: hidden; 
            }
            
            /* Sacamos el ticket de su escondite y lo pegamos en la esquina superior izquierda */
            #ticket-imprimible {
              display: block !important;
              visibility: visible !important;
              position: fixed !important;
              top: 0 !important;
              left: 0 !important;
              width: 58mm !important; /* Ancho estándar de ticket. Cambia a 80mm si es necesario */
              padding: 4mm !important;
              background: white !important;
              color: black !important;
              font-family: monospace !important;
              text-align: center !important;
            }

            /* Nos aseguramos de que el texto y QR también se vean */
            #ticket-imprimible * {
              visibility: visible !important;
            }
          }
        `}
            </style>

            {/* 3. EL TICKET (Estructura optimizada para térmicas) */}
            <div id="ticket-imprimible">

                <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 5px 0', lineHeight: '1.2' }}>
                    {producto.nombre}
                </h2>

                <p style={{ fontSize: '12px', color: '#555', margin: '0 0 10px 0' }}>
                    {producto.categorias?.nombre || 'Sin categoría'}
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
                    {/* El código QR. Cambia el 'size' si lo sientes muy grande o pequeño en papel */}
                    <QRCodeSVG value={urlQR} size={110} />
                </div>

                <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 5px 0' }}>
                    ${producto.precio}
                </h1>

                <p style={{ fontSize: '10px', color: '#888', margin: '0' }}>
                    Escanea para ver detalles
                </p>

            </div>
        </div>
    );
}