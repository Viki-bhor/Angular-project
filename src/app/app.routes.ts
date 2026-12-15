import { Routes } from '@angular/router';
import { SignalsComponent } from './components/signals/signals.component';
import { AngularComponent } from './components/angular/angular.component';

export const routes: Routes = [
    {path: '', component: AngularComponent},
    {path: 'signals', component: SignalsComponent},
];
