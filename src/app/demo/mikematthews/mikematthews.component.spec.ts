import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';

import { MikematthewsComponent } from './mikematthews.component';

describe('MikematthewsComponent', () => {
  let component: MikematthewsComponent;
  let fixture: ComponentFixture<MikematthewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MikematthewsComponent ],
      providers: [
        {
          provide: BreakpointObserver,
          useValue: {
            observe: () => ({
              subscribe: () => ({ unsubscribe: () => undefined })
            })
          }
        }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MikematthewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
