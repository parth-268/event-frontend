import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private themeId = 'app-theme';

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    // Only try to set theme in the browser
    if (isPlatformBrowser(this.platformId)) {
      this.setTheme('lara-light-blue');
    }
  }

  setTheme(theme: string) {
    if (!isPlatformBrowser(this.platformId)) return;

    const themePath = `/node_modules/@primeng/themes/${theme}/theme.css`;

    let themeLink = document.getElementById(this.themeId) as HTMLLinkElement;

    if (!themeLink) {
      themeLink = document.createElement('link');
      themeLink.id = this.themeId;
      themeLink.rel = 'stylesheet';
      document.head.appendChild(themeLink);
    }

    themeLink.href = themePath;
  }
}
