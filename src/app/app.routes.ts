import { Routes } from '@angular/router';
import { HeaderComponent } from './Shared/header/header';
import { FooterComponent } from './Shared/footer/footer';
import { HomeComponent } from './Components/home/home';
import { AboutComponent } from './Components/about/about';
import { WorkComponent } from './Components/work/work';
import { FeatureComponent } from './Components/feature/feature';
import { ClientComponent } from './Components/client/client';
import { ContactComponent } from './Components/contact/contact';


export const routes: Routes = [

{ path: '', component: HomeComponent }, 
{ path: 'Header', component: HeaderComponent },
{ path: 'Footer', component: FooterComponent },
{path: 'About', component: AboutComponent},
{path: 'Work', component: WorkComponent},
{path: 'Feature', component: FeatureComponent},
{path: 'Client', component: ClientComponent},
{path: 'Contact', component: ContactComponent}

];
