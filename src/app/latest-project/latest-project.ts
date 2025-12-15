import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-latest-project',
  imports: [FontAwesomeModule],
  templateUrl: './latest-project.html',
  styleUrl: './latest-project.css',
})
export class LatestProject {

  faEye = faEye;
  faGithub = faGithub;

}
