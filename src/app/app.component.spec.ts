import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let capturedQuery = '';
  let mediaMatches = false;
  let capturedMediaListener: ((event: MediaQueryListEvent) => void) | undefined;

  const stubMatchMedia = (): void => {
    spyOn(window, 'matchMedia').and.callFake((query: string) => {
      capturedQuery = query;
      return {
        get matches(): boolean { return mediaMatches; },
        addEventListener: (_t: string, l: (e: MediaQueryListEvent) => void) => { capturedMediaListener = l; },
        removeEventListener: () => undefined,
        addListener: (l: (e: MediaQueryListEvent) => void) => { capturedMediaListener = l; },
        removeListener: () => undefined,
        dispatchEvent: () => true
      } as unknown as MediaQueryList;
    });
  };

  const createComponent = (): { fixture: ComponentFixture<AppComponent>; component: AppComponent } => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    return { fixture, component: fixture.componentInstance };
  };

  beforeEach(async () => {
    capturedQuery = '';
    mediaMatches = false;
    capturedMediaListener = undefined;
    stubMatchMedia();

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, MatButtonModule, MatMenuModule, MatIconModule],
      declarations: [AppComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  it('should create the app', () => {
    const { component } = createComponent();
    expect(component).toBeTruthy();
  });

  it(`should have as title 'mmprod'`, () => {
    const { component } = createComponent();
    expect(component.title).toEqual('mmprod');
  });

  it('should model every nav destination once', () => {
    const { component } = createComponent();
    expect(component.navItems.map(item => item.label))
      .toEqual(['Home', 'Equipment and Services', 'Contact Us', 'Demos']);
    const demos = component.navItems.find(item => item.label === 'Demos');
    expect(demos?.children?.map(child => child.routerLink))
      .toEqual(['demo/mikematthews', 'demo/bernieconway']);
  });

  it('should render one anchor per top-level nav item', () => {
    const { fixture } = createComponent();
    const anchors = Array.from(fixture.nativeElement.querySelectorAll('.menu a.menu-link')) as HTMLAnchorElement[];
    expect(anchors.map(a => a.textContent?.trim()))
      .toEqual(['Home', 'Equipment and Services', 'Contact Us', 'Demos']);
  });

  it('should not render the mobile drawer while closed', () => {
    const { fixture } = createComponent();
    expect(fixture.nativeElement.querySelector('.mobile-nav')).toBeNull();
  });

  it('should expose the same destinations when the drawer opens', () => {
    const { fixture, component } = createComponent();
    component.toggleMobileNav();
    fixture.detectChanges();

    const drawer = fixture.nativeElement.querySelector('.mobile-nav') as HTMLElement;
    expect(drawer).not.toBeNull();

    const sectionLabels = Array.from(drawer.querySelectorAll('.mobile-nav-section'))
      .map(s => s.textContent?.trim());
    expect(sectionLabels).toEqual(['Demos']);

    const subLinks = Array.from(drawer.querySelectorAll('a.sub-link')) as HTMLAnchorElement[];
    expect(subLinks.map(a => a.textContent?.trim())).toEqual(['Mike Matthews', 'Bernie Conway']);

    const plainLinks = Array.from(drawer.querySelectorAll('a:not(.sub-link)')) as HTMLAnchorElement[];
    expect(plainLinks.map(a => a.textContent?.trim()))
      .toEqual(['Home', 'Equipment and Services', 'Contact Us']);
  });

  it('should close the drawer when it is clicked', () => {
    const { fixture, component } = createComponent();
    component.toggleMobileNav();
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('.mobile-nav') as HTMLElement).click();
    fixture.detectChanges();

    expect(component.mobileNavOpen).toBeFalse();
    expect(fixture.nativeElement.querySelector('.mobile-nav')).toBeNull();
  });

  it('should close the drawer when the viewport leaves the mobile breakpoint', () => {
    const { component } = createComponent();
    component.toggleMobileNav();
    expect(component.mobileNavOpen).toBeTrue();

    expect(capturedQuery).toBe('(max-width: 600px)');
    expect(capturedMediaListener).toBeDefined();
    mediaMatches = false;
    capturedMediaListener!({ matches: false } as MediaQueryListEvent);

    expect(component.mobileNavOpen).toBeFalse();
  });

  it('should keep the drawer state untouched while the viewport stays mobile', () => {
    const { component } = createComponent();
    component.toggleMobileNav();

    mediaMatches = true;
    capturedMediaListener!({ matches: true } as MediaQueryListEvent);

    expect(component.mobileNavOpen).toBeTrue();
  });
});
