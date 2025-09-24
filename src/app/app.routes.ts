import { Routes } from '@angular/router';
import { ExerciseList } from './exercise-list/exercise-list';
import { ExercisesSide } from './exercises-side/exercises-side';
import { Home } from './home/home';
import { Info } from './info/info';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'info',
        component: Info
    },
    {
        path: 'back',
        component: ExerciseList
    },
    {
        path: 'side',
        component: ExercisesSide
    }
];
