import { Component, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'app-mikematthews',
  templateUrl: './mikematthews.component.html',
  styleUrls: ['./mikematthews.component.scss']
})
export class MikematthewsComponent implements OnInit {
  gridCols = 2;

  constructor(private breakpointObserver: BreakpointObserver) {}

  ngOnInit() {
    this.breakpointObserver.observe([Breakpoints.Handset]).subscribe(result => {
      this.gridCols = result.matches ? 1 : 2;
    });
  }
}
