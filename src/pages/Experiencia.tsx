import React from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Experiencia.css';

const Experiencia: React.FC = () => {
  const YOUTUBE_VIDEO_URL = "https://docs.google.com/videos/d/1Pllfof0Fm2LyfVV7T65vTeSrlS7U2N2McYrO32UI02g/edit?usp=sharing";

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--background': '#1f0b35', '--color': '#ffffff' }}>
          <IonTitle style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>Mi Experiencia</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="exp-container" fullscreen>
        <div className="exp-content">
          <div className="exp-card">
            <div className="exp-title-container">
              <h2 className="exp-title">Experiencia Personal</h2>
              <p className="exp-subtitle">Video explicativo sobre el desarrollo de la aplicación</p>
            </div>

            {/* Responsive Video Container */}
            <div className="video-wrapper">
              <iframe 
                src={YOUTUBE_VIDEO_URL} 
                title="Experiencia de Desarrollo" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </div>

            <div className="description-box">
              <h3 className="desc-title">Comentarios sobre la App</h3>
              <p className="desc-text">
                En esta sección se muestra el video de mi experiencia personal trabajando con Ionic y React, explicando y enseñando la interfaz.
              </p>
            </div>

            <div className="note-box">
              <p className="note-text">
                💡 <strong>Nota:</strong> Rosmeris Jimenez C.
              </p>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Experiencia;

