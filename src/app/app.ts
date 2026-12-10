import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface SitePage {
  path: string;
  label: string;
  menuLabel?: string;
  blurb: string;
  inHeader: boolean;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly siteName = 'SPACE 1';
  protected readonly logo = 'assets/images/logo/Logo.webp';

  protected readonly pages: SitePage[] = [
    { path: '/', label: 'Home', blurb: 'Welcome and highlights', inHeader: true },
    { path: '/about', label: 'About Us', blurb: 'Who we are and how we work', inHeader: true },
    { path: '/learning-academy', label: 'Learning Academy', blurb: 'Ten tracks, flexible formats', inHeader: true },
    { path: '/innovation-research', label: 'Innovation & Research', blurb: 'Research areas and challenges', inHeader: true },
    { path: '/space-medicine', label: 'Space Medicine', blurb: 'Human health beyond Earth', inHeader: false },
    { path: '/experience', label: 'Experiences', menuLabel: 'Cosmic Experience Centre', blurb: 'Planetarium, simulators, stargazing', inHeader: true },
    { path: '/future-industries', label: 'Future Space Industries', blurb: 'The space economy and its future', inHeader: false },
    { path: '/partnerships', label: 'Partnerships', blurb: 'Work with SPACE 1', inHeader: true },
    { path: '/events-community', label: 'Events & Community', blurb: 'Nights, lectures, challenges', inHeader: false },
    { path: '/join', label: 'Join SPACE 1', blurb: 'Register, volunteer, mentor', inHeader: false },
    { path: '/knowledge-hub', label: 'Knowledge Hub', blurb: 'Articles, briefings, glossary', inHeader: false },
    { path: '/contact', label: 'Contact Us', blurb: 'Enquiries and location', inHeader: false },
  ];
  protected readonly headerPages = this.pages.filter((p) => p.inHeader);

  protected readonly footerMenu = [
    { label: 'About Us', path: '/about' },
    { label: 'Learning Academy', path: '/learning-academy' },
    { label: 'Partnerships', path: '/partnerships' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Contact Us', path: '/contact' },
  ];
  protected readonly footerDisclaimer =
    'Disclaimer: SPACE 1 is a proposed 5-year, 3-phase initiative by People’s Planet to advance space science, education, and innovation. All plans, facilities, and partnerships described are informational, subject to feasibility, funding, and approvals, and may be modified as the project develops.';

  protected readonly menuOpen = signal(false);
  protected readonly headerSolid = signal(false);
  protected readonly headerHidden = signal(false);
  protected readonly progress = signal(0);
  private lastY = 0;

  protected openMenu(): void {
    this.menuOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.menuOpen()) this.closeMenu();
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.headerSolid.set(y > 40);
    this.headerHidden.set(y > this.lastY && y > 300 && !this.menuOpen());
    this.lastY = y;
    this.progress.set(max > 0 ? y / max : 0);
  }
}
