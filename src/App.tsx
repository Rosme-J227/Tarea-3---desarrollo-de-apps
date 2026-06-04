import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { 
  personOutline, 
  calculatorOutline, 
  languageOutline, 
  gridOutline, 
  playCircleOutline 
} from 'ionicons/icons';

import Inicio from './pages/Inicio';
import Sumadora from './pages/Sumadora';
import Traductor from './pages/Traductor';
import Tabla from './pages/Tabla';
import Experiencia from './pages/Experiencia';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/inicio">
            <Inicio />
          </Route>
          <Route exact path="/sumadora">
            <Sumadora />
          </Route>
          <Route exact path="/traductor">
            <Traductor />
          </Route>
          <Route exact path="/tabla">
            <Tabla />
          </Route>
          <Route exact path="/experiencia">
            <Experiencia />
          </Route>
          <Route exact path="/">
            <Redirect to="/inicio" />
          </Route>
        </IonRouterOutlet>
        
        <IonTabBar slot="bottom" style={{ '--background': '#0f051c', '--border-color': 'rgba(255, 255, 255, 0.08)' }}>
          <IonTabButton tab="inicio" href="/inicio" style={{ '--color-selected': '#a855f7' }}>
            <IonIcon aria-hidden="true" icon={personOutline} />
            <IonLabel>Inicio</IonLabel>
          </IonTabButton>
          
          <IonTabButton tab="sumadora" href="/sumadora" style={{ '--color-selected': '#a855f7' }}>
            <IonIcon aria-hidden="true" icon={calculatorOutline} />
            <IonLabel>Sumadora</IonLabel>
          </IonTabButton>
          
          <IonTabButton tab="traductor" href="/traductor" style={{ '--color-selected': '#a855f7' }}>
            <IonIcon aria-hidden="true" icon={languageOutline} />
            <IonLabel>Traductor</IonLabel>
          </IonTabButton>
          
          <IonTabButton tab="tabla" href="/tabla" style={{ '--color-selected': '#a855f7' }}>
            <IonIcon aria-hidden="true" icon={gridOutline} />
            <IonLabel>Tabla</IonLabel>
          </IonTabButton>
          
          <IonTabButton tab="experiencia" href="/experiencia" style={{ '--color-selected': '#a855f7' }}>
            <IonIcon aria-hidden="true" icon={playCircleOutline} />
            <IonLabel>Experiencia</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
