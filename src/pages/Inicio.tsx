import React from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonIcon
} from '@ionic/react';
import { personOutline, mailOutline, cardOutline } from 'ionicons/icons';
import './Inicio.css';

const Inicio: React.FC = () => {
  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--background': '#1f0b35', '--color': '#ffffff' }}>
          <IonTitle style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}>Mi Perfil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="inicio-container" fullscreen>
        <div className="inicio-content">
          <div className="profile-card">
            <div className="photo-container">
              <img
                src="/foto.png"
                alt="Rosmeris Jimenez"
                className="student-photo"
                onError={(e) => {
                  // Fallback to placeholder if image fails to load
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150';
                }}
              />
            </div>
            
            <h1 className="student-title">Rosmeris Jimenez</h1>
            <p className="student-subtitle">Estudiante ITLA</p>

            <div className="info-list">
              <div className="info-item">
                <IonIcon icon={personOutline} className="info-icon" />
                <div className="info-details">
                  <span className="info-label">Nombre</span>
                  <span className="info-value">Rosmeris</span>
                </div>
              </div>

              <div className="info-item">
                <IonIcon icon={personOutline} className="info-icon" />
                <div className="info-details">
                  <span className="info-label">Apellido</span>
                  <span className="info-value">Jimenez</span>
                </div>
              </div>

              <div className="info-item">
                <IonIcon icon={cardOutline} className="info-icon" />
                <div className="info-details">
                  <span className="info-label">Matrícula</span>
                  <span className="info-value">2024-1779</span>
                </div>
              </div>

              <div className="info-item">
                <IonIcon icon={mailOutline} className="info-icon" />
                <div className="info-details">
                  <span className="info-label">Correo Institucional</span>
                  <span className="info-value">20241779@itla.edu.do</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Inicio;
