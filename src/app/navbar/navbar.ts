import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  menuOpen = signal(false);

  scrollTo(section: string): void {
    // Close the menu after clicking a link on mobile
    this.menuOpen.set(false);

    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
    } else {
      console.warn(`Section ID #${section} not found.`);
    }
  }

  isMenuOpen() {
    return this.menuOpen();
  }

  toggleMenu() {
  this.menuOpen.update(value => !value);
  }

  reloadPage() {
  window.scrollTo(0, 0);
    window.location.reload();
  }


}

