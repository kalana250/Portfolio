import { Component } from '@angular/core';
import { CommonModule, NgStyle } from '@angular/common';

interface Tool {
  name: string;
  iconPath: string;
}

@Component({
  selector: 'app-tools',
  standalone: true,
  imports: [CommonModule, NgStyle],   // ✅ Add this
  templateUrl: './tools.html',
  styleUrls: ['./tools.css'],
})
export class Tools {
  tools: Tool[] = [
    { name: 'IntelliJ IDEA', iconPath: 'https://skillicons.dev/icons?i=idea&theme=light' },
    { name: 'VS Code', iconPath: 'https://skillicons.dev/icons?i=vscode&theme=light' },
    { name: 'Visual Studio', iconPath: 'https://skillicons.dev/icons?i=visualstudio&theme=light' },
    { name: 'Figma', iconPath: 'https://skillicons.dev/icons?i=figma&theme=light' },
    { name: 'Android Studio', iconPath: 'https://skillicons.dev/icons?i=androidstudio&theme=light' },
  ];

  hoveredTool: string | null = null;
  mouseX = 0;
  mouseY = 0;

  onMouseEnter(toolName: string) {
    this.hoveredTool = toolName;
  }

  onMouseLeave() {
    this.hoveredTool = null;
  }

  onMouseMove(event: MouseEvent) {
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;
  }
}
