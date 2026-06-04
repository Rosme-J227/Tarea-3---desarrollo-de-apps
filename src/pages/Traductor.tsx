import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonIcon
} from '@ionic/react';
import { languageOutline } from 'ionicons/icons';
import './Traductor.css';

const Traductor: React.FC = () => {
  const [numString, setNumString] = useState<string>('');
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [lastTranslatedNumber, setLastTranslatedNumber] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);


  const translateToSpanish = (num: number): string => {
    if (num === 1000) return 'mil';
    if (num === 0) return 'cero';

    const unidades = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
    const especiales = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
    const decenas = ['', 'diez', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
    const centenas = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

    if (num < 10) {
      return unidades[num];
    } else if (num < 20) {
      return especiales[num - 10];
    } else if (num < 30) {
      if (num === 20) return 'veinte';
      if (num === 21) return 'veintiuno';
      if (num === 22) return 'veintidós';
      if (num === 23) return 'veintitrés';
      if (num === 24) return 'veinticuatro';
      if (num === 25) return 'veinticinco';
      if (num === 26) return 'veintiséis';
      if (num === 27) return 'veintisiete';
      if (num === 28) return 'veintiocho';
      if (num === 29) return 'veintinueve';
    } else if (num < 100) {
      const d = Math.floor(num / 10);
      const u = num % 10;
      if (u === 0) return decenas[d];
      return decenas[d] + ' y ' + unidades[u];
    } else if (num < 1000) {
      if (num === 100) return 'cien';
      const c = Math.floor(num / 100);
      const resto = num % 100;
      if (resto === 0) return centenas[c];
      return centenas[c] + ' ' + translateToSpanish(resto);
    }
    return '';
  };

  const handleTranslate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setTranslatedText(null);
    setLastTranslatedNumber(null);

    if (numString.trim() === '') {
      setError('Por favor, ingrese un número.');
      return;
    }

    const val = parseInt(numString, 10);

    // Validations: check if integer, check range 1 to 1000
    if (isNaN(val) || val.toString() !== numString) {
      setError('Por favor, ingrese un número entero válido.');
      return;
    }

    if (val < 1 || val > 1000) {
      setError('El número debe estar en el rango de 1 a 1000.');
      return;
    }

    const text = translateToSpanish(val);
    setTranslatedText(text);
    setLastTranslatedNumber(val);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--background': '#1f0b35', '--color': '#ffffff' }}>
          <IonTitle style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>Traductor de Números</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="traductor-container" fullscreen>
        <div className="traductor-content">
          <form className="translator-card" onSubmit={handleTranslate}>
            <div className="trans-title-container">
              <h2 className="trans-title">Traductor a Letras</h2>
              <p className="trans-subtitle">Escribe un número del 1 al 1000 para traducirlo al español</p>
            </div>

            <div className="input-group">
              <label htmlFor="numberInput" className="input-label">Número a Traducir</label>
              <input
                id="numberInput"
                type="number"
                min="1"
                max="1000"
                step="1"
                className="modern-input"
                placeholder="Ej. 326"
                value={numString}
                onChange={(e) => setNumString(e.target.value)}
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="translate-button">
              <IonIcon icon={languageOutline} />
              Traducir
            </button>

            {translatedText !== null && lastTranslatedNumber !== null && (
              <div className="result-container">
                <div className="result-label">Traducción</div>
                <div className="result-number">({lastTranslatedNumber})</div>
                <h3 className="result-text">“{translatedText}”</h3>
              </div>
            )}
          </form>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Traductor;
