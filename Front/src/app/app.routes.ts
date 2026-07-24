import { Routes } from '@angular/router';
import { Connaissance } from './connaissance/connaissance';
import { Chat } from './chat/chat';
import { ConnaissanceForm } from './connaissance-form/connaissance-form';

export const routes: Routes = [
    { path: 'connaissance', component: Connaissance},
    { path: 'chat', component: Chat},
    { path: 'ajouter-connaissance', component: ConnaissanceForm}, 
   
];
