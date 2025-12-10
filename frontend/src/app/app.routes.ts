import { Routes } from '@angular/router';
import { LearningModulesComponent } from './learning-modules/learning-modules.component';

export const routes: Routes = [
  { path: '', component: LearningModulesComponent },
  { path: '**', redirectTo: '' }
];
