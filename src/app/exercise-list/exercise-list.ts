import { Component, ElementRef, viewChildren } from '@angular/core';
import { Video } from "../video/video";
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-exercise-list',
  imports: [Video, RouterLink],
  templateUrl: './exercise-list.html',
  styleUrl: './exercise-list.css',
  standalone: true
})
export class ExerciseList {
  public players = viewChildren<ElementRef>('video');

  public ngAfterViewInit() {
    // this.players().forEach((element) => {
    //   console.log(element);
    //   const player = new (Plyr as any)(element.nativeElement, {
    //     // Optional configuration options
    //     controls: ['play-large', 'play', 'progress', 'current-time', 'volume','fullscreen'],
    //   });
    // });
  }


}
