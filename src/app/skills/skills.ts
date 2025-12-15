import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillGroup {
  title: string;
  skills: Skill[];
}

interface Skill {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class Skills {

  skillGroups: SkillGroup[] = [
    {
      title: "Programming Language",
      skills: [
        { name: "Java", icon: "https://skillicons.dev/icons?i=java&theme=light" },
        { name: "Python", icon: "https://skillicons.dev/icons?i=python&theme=light" },
        { name: "C++", icon: "https://skillicons.dev/icons?i=cpp&theme=light" },
        { name: "C#", icon: "https://skillicons.dev/icons?i=cs&theme=light" },
        { name: "Dart", icon: "https://skillicons.dev/icons?i=dart&theme=light"}
      ]
    },
    {
      title: "Web Development",
      skills: [
        { name: "HTML", icon: "https://skillicons.dev/icons?i=html&theme=light" },
        { name: "CSS", icon: "https://skillicons.dev/icons?i=css&theme=light" },
        { name: "JavaScript", icon: "https://skillicons.dev/icons?i=js&theme=light" },
        { name: "TypeScript", icon: "https://skillicons.dev/icons?i=ts&theme=light" }
      ]
    },
    {
      title: "Front-End Framework",
      skills: [
        { name: "Angular", icon: "https://skillicons.dev/icons?i=angular&theme=light" },
        { name: "React", icon: "https://skillicons.dev/icons?i=react&theme=light" },
        { name: "Bootstrap", icon: "https://skillicons.dev/icons?i=bootstrap&theme=light" }
      ]
    },
    {
      title: "Back-End Framework",
      skills: [
        { name: "Spring Boot", icon: "https://skillicons.dev/icons?i=spring&theme=light" },
        { name: "Node.js", icon: "https://skillicons.dev/icons?i=nodejs&theme=light" }
      ]
    },
    {
      title: "Mobile Development",
      skills: [
        { name: "Flutter", icon: "https://skillicons.dev/icons?i=flutter&theme=light" },
        { name: "Kotlin", icon: "https://skillicons.dev/icons?i=kotlin&theme=light" }
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL", icon: "https://skillicons.dev/icons?i=mysql&theme=light" },
        { name: "PostgreSQL", icon: "https://skillicons.dev/icons?i=postgresql&theme=light" },
        { name: "MongoDB", icon: "https://skillicons.dev/icons?i=mongodb&theme=light" }
      ]
    },
    {
      title: "Other",
      skills:[
        { name: "Git", icon: "https://skillicons.dev/icons?i=git&theme=light"},
        { name: "GitHub", icon: "https://skillicons.dev/icons?i=github&theme=light"},
        { name: "AWS", icon: "https://skillicons.dev/icons?i=aws&theme=light"},
        { name: "Firebase", icon: "https://skillicons.dev/icons?i=firebase&theme=light"}
      ]
    }
  ];
}
