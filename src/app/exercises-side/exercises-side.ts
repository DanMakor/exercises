import { Component } from '@angular/core';
import { Video } from "../video/video";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-exercises-side',
  imports: [Video, RouterLink],
  templateUrl: './exercises-side.html',
  styleUrl: './exercises-side.css'
})
export class ExercisesSide {

}
