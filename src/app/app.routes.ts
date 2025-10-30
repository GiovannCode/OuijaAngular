import { HomeComponent } from './pages/home/home.component';
import { Routes } from '@angular/router';

//Aqui cada quien tiene que poner su import como este, hacia su componente
import { GiovanniDavilaComponent } from './pages/giovanni-davila-component/giovanni-davila-component';
import { LuisJaraComponent } from './pages/luis-jara-component/luis-jara-component';
import { BrendaJaraComponent } from './pages/brenda-jara-component/brenda-jara-component';
import { EmilioCerecero } from './pages/emilio-cerecero/emilio-cerecero';
import { DanielAguirreComponent } from './pages/daniel-aguirre-component/daniel-aguirre.component';

// import { SuComponenteComponent } from './pages/su-componente/su-componente.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },      
  //Aqui lo tiene que poner como este despues de la coma
  { path: 'giovanni', component: GiovanniDavilaComponent },
  { path: 'luisjara', component: LuisJaraComponent },
  { path: 'brendajara', component: BrendaJaraComponent },
  { path: 'emilio-cerecero', component: EmilioCerecero },
  { path: 'daniel', component: DanielAguirreComponent }
  //Aqui
  //{ path: 'su nombre', component: SuComponente },
];


