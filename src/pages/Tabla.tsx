import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonIcon
} from '@ionic/react';
import { gridOutline } from 'ionicons/icons';
import './Tabla.css';

interface TableRow {
  multiplier: number;
  result: number;
}

const Tabla: React.FC = () => {
  const [numString, setNumString] = useState<string>('');
  const [tableData, setTableData] = useState<TableRow[] | null>(null);
  const [baseNumber, setBaseNumber] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateTable = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setTableData(null);
    setBaseNumber(null);

    if (numString.trim() === '') {
      setError('Por favor, ingrese un número.');
      return;
    }

    const base = parseFloat(numString);

    if (isNaN(base)) {
      setError('Por favor, ingrese un valor numérico válido.');
      return;
    }

    const data: TableRow[] = [];
    for (let i = 1; i <= 13; i++) {
      data.push({
        multiplier: i,
        result: base * i
      });
    }

    setTableData(data);
    setBaseNumber(base);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--background': '#1f0b35', '--color': '#ffffff' }}>
          <IonTitle style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>Tabla de Multiplicar</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="tabla-container" fullscreen>
        <div className="tabla-content">
          <div className="tabla-card">
            <form onSubmit={handleGenerateTable} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="table-title-container">
                <h2 className="table-title">Generador de Tabla</h2>
                <p className="table-subtitle">Ingresa un número para calcular su tabla hasta el 13</p>
              </div>

              <div className="input-group">
                <label htmlFor="baseNumberInput" className="input-label font-bold">Número Base</label>
                <input
                  id="baseNumberInput"
                  type="number"
                  step="any"
                  className="modern-input"
                  placeholder="Ej. 5"
                  value={numString}
                  onChange={(e) => setNumString(e.target.value)}
                />
              </div>

              {error && <div className="error-message">{error}</div>}

              <button type="submit" className="generate-button">
                <IonIcon icon={gridOutline} />
                Generar Tabla
              </button>
            </form>

            {tableData && baseNumber !== null && (
              <div className="results-list">
                {tableData.map((row) => (
                  <div key={row.multiplier} className="multiplication-row">
                    <span className="operand-base">{baseNumber}</span>
                    <span className="operator">×</span>
                    <span className="operand-multiplier">{row.multiplier}</span>
                    <span className="equals-sign">=</span>
                    <span className="result-val">{row.result % 1 === 0 ? row.result : row.result.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tabla;
