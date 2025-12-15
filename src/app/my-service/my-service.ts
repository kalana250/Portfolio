import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGlobe, faDesktop, faMobileAlt, faPencilAlt, faServer, faPalette } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-my-service',
  imports: [FontAwesomeModule],
  templateUrl: './my-service.html',
  styleUrl: './my-service.css',
})
export class MyService {
  faGlobe = faGlobe;
  faDesktop = faDesktop;
  faMobileAlt = faMobileAlt;
  faPencilAlt = faPencilAlt;
  faServer = faServer;
  faPalette = faPalette;

}
