import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';

import { BernieconwayComponent } from './bernieconway.component';

describe('BernieconwayComponent', () => {
  let component: BernieconwayComponent;
  let fixture: ComponentFixture<BernieconwayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BernieconwayComponent ],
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

    fixture = TestBed.createComponent(BernieconwayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
