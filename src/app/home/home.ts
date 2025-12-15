import { Component, signal } from '@angular/core';


@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  menuOpen = signal(false);

  scrollTo(section: string) {
  // Close the menu after clicking a link on mobile
      this.menuOpen.set(false);

      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
      } else {
        console.warn(`Section ID #${section} not found.`);
      }
  }

  // You can put dynamic content here if needed, e.g., fetched from a service.
  name: string = 'Kalana';
  headline: string = 'Hi, I\'m';
  tagline: string = 'A passionate Software Engineer and Full-Stack Developer crafting innovative digital solutions with modern technologies';

  openCV() {
    window.open('assets/doc/cv.pdf', '_blank');
  }

}
