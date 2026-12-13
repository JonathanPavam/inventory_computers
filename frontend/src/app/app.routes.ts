import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Computer } from './pages/computer/computer';
/*import { Smartphone } from './pages/smartphone/smartphone';*/
import { Control } from './pages/control/control';

export const routes: Routes = [

{path: 'home', component: Home},
{path: 'computer', component: Computer},
/*{path: 'smartphone', component: Smartphone},*/
{path: 'control', component: Control},
{ path: '', redirectTo: 'home', pathMatch: 'full' }
];
