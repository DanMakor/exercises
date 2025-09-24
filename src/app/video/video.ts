import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-video',
  imports: [],
  templateUrl: './video.html',
  styleUrl: './video.css',
  standalone: true
})
export class Video {
  public fileName = input.required<string>();
  public title = input.required<string>();
  public targets = input.required<string>();
  public note = input<string>();

  source = computed(() => `videos/${this.fileName()}.mp4`);
}
