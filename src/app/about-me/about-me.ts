import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-about-me',
  imports: [],
  templateUrl: './about-me.html',
  styleUrl: './about-me.css',
})
export class AboutMe {

  experienceYears = signal('3+');
  projectsCompleted = signal('20');

}
