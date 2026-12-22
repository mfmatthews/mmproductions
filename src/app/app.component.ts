import { Component, OnDestroy, ViewEncapsulation } from '@angular/core';

export interface NavItem {
  label: string;
  routerLink?: string;
  children?: NavItem[];
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AppComponent implements OnDestroy {
  title = 'mmprod';
  mobileNavOpen = false;

  // Keep this breakpoint in sync with $bp-mobile-max in styles.scss.
  private static readonly mobileQuery = '(max-width: 600px)';
  private readonly mediaQueryList: MediaQueryList;
  private readonly mediaListener = (_event: MediaQueryListEvent) => this.onMediaChange();

  // Single source of truth for navigation; desktop bar and mobile drawer
  // both render from this list so they can never drift apart.
  readonly navItems: NavItem[] = [
    { label: 'Home', routerLink: 'home' },
    { label: 'Equipment and Services', routerLink: 'studio' },
    { label: 'Contact Us', routerLink: 'contact' },
    {
      label: 'Demos',
      children: [
        { label: 'Mike Matthews', routerLink: 'demo/mikematthews' },
        { label: 'Bernie Conway', routerLink: 'demo/bernieconway' }
      ]
    }
  ];

  constructor() {
    this.mediaQueryList = window.matchMedia(AppComponent.mobileQuery);
    this.mediaQueryList.addEventListener('change', this.mediaListener);
    this.onMediaChange();
  }

  ngOnDestroy(): void {
    this.mediaQueryList.removeEventListener('change', this.mediaListener);
  }

  toggleMobileNav(): void {
    this.mobileNavOpen = !this.mobileNavOpen;
  }

  closeMobileNav(): void {
    this.mobileNavOpen = false;
  }

  get demosChildren(): NavItem[] {
    return this.navItems.find(item => item.label === 'Demos')?.children ?? [];
  }

  private onMediaChange(): void {
    if (!this.mediaQueryList.matches) {
      this.closeMobileNav();
    }
  }
}
