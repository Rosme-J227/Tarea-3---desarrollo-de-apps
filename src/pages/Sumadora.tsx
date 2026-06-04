import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonIcon
} from '@ionic/react';
import { addOutline } from 'ionicons/icons';
import './Sumadora.css';

const Sumadora: React.FC = () => {
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (num1.trim() === '' || num2.trim() === '') {
      setError('Por favor, complete ambos campos.');
      return;
    }

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setError('Por favor, ingrese números válidos.');
      return;
    }

    setResult(n1 + n2);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--background': '#1f0b35', '--color': '#ffffff' }}>
          <IonTitle style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>Sumadora</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="sumadora-container" fullscreen>
        <div className="sumadora-content">
          <form className="calculator-card" onSubmit={handleCalculate}>
            <div className="calc-title-container">
              <h2 className="calc-title">Suma de Números</h2>
              <p className="calc-subtitle">Introduce dos valores numéricos para sumarlos</p>
            </div>

            <div className="input-group">
              <label htmlFor="num1" className="input-label">Primer Número</label>
              <input
                id="num1"
                type="number"
                step="any"
                className="modern-input"
                placeholder="Ej. 10"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label htmlFor="num2" className="input-label">Segundo Número</label>
              <input
                id="num2"
                type="number"
                step="any"
                className="modern-input"
                placeholder="Ej. 5"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="sum-button">
              <IonIcon icon={addOutline} />
              Sumar
            </button>

            {result !== null && (
              <div className="result-container">
                <div className="result-label">Resultado de la suma</div>
                <h3 className="result-value">{result}</h3>
              </div>
            )}
          </form>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Sumadora;
