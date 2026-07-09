import { Routes } from '@angular/router';
import { HomenavigationComponent } from './+navigation/homenavigation/ui/homenavigation.component';
import { KarnavigationComponent } from './+navigation/karnavigation/ui/karnavigation.component';
import { LoginComponent } from './+pages/+home/login/ui/login.component';
import { AboutComponent } from './+pages/+home/about/ui/about.component';
import { OmorComponent } from './+pages/+kar/omor/ui/omor.component';
import { ProfComponent } from './+pages/+kar/prof/ui/prof.component';

export const routes: Routes = [
    {
        path: 'home', component: HomenavigationComponent, children: [

            { path: '', redirectTo: 'home', pathMatch: 'full' }
        ]
    },
    {
        path: 'kar', component: KarnavigationComponent, children: [
            { path: 'omor', component: OmorComponent },
            { path: '', redirectTo: 'omor', pathMatch: 'full' }
        ]
    },
    { path: 'about', component: AboutComponent },
    { path: 'login', component: LoginComponent },
    { path: '', redirectTo: 'home', pathMatch: 'prefix' },
    { path: 'prof', component: ProfComponent },
];
