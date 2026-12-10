import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
const PAGE_SCRIPTS = [
  'assets/js/video-lazy.js',
  'assets/js/components.js',
  'assets/js/animations.js',
  'assets/js/homeslider.js',
];

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class AboutComponent implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  ngAfterViewInit(): void {
    this.host.nativeElement.querySelectorAll('video').forEach((video) => {
      video.muted = true;
      if (video.autoplay && !video.classList.contains('lazy-video')) {
        video.play().catch(() => {});
      }
    });

    document.querySelectorAll('script[data-page-script]').forEach((s) => s.remove());
    for (const src of PAGE_SCRIPTS) {
      const script = document.createElement('script');
      script.src = `${src}`;
      script.async = false; 
      script.dataset['pageScript'] = '';
      document.body.appendChild(script);
    }
  }
  
}
