import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-emilio-cerecero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './emilio-cerecero.html',
  styleUrls: ['./emilio-cerecero.scss']
})
export class EmilioCerecero {
  // controla la clase `active` en la plantilla
  isActive = false;

  // tecnologías mostradas en los satélites (icon puede ser un texto o emoji)
  technologies = [
    { icon: '⚛️', delay: '0s' },
    { icon: '🅰️', delay: '0.2s' },
    { icon: '🟦', delay: '0.4s' },
    { icon: '🐙', delay: '0.6s' }
  ];

  // partículas para el fondo (valores de ejemplo)
  particles = Array.from({ length: 12 }).map((_, i) => ({
    size: `${(Math.random() * 6 + 2).toFixed(2)}px`,
    x: `${Math.floor(Math.random() * 100)}%`,
    y: `${Math.floor(Math.random() * 100)}%`,
    delay: `${(Math.random() * 5).toFixed(2)}s`
  }));

  toggleActive() {
    this.isActive = !this.isActive;
  }

}
