import { Component } from '@angular/core';
import { Demo, DEMOS } from './demos.data';

@Component({
  selector: 'app-demos',
  templateUrl: './demos.component.html'
})
export class DemosComponent {
  readonly demos: Demo[] = DEMOS;

  audioSrc(demo: Demo): string {
    return 'assets/demos/' + encodeURIComponent(demo.file);
  }
}
