import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Home } from "./home/home";
import { AboutMe } from "./about-me/about-me";
import { Tools } from "./tools/tools";
import { Skills } from "./skills/skills";
import { MyService } from "./my-service/my-service";
import { LatestProject } from "./latest-project/latest-project";
import { Footer } from "./footer/footer";
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { Contact } from "./contact/contact";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Home, AboutMe, Tools, Skills, MyService, LatestProject, Footer, FontAwesomeModule, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
