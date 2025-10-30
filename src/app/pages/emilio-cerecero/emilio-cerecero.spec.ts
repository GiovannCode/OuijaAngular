import { Component } from '@angular/core';

@Component({
  selector: 'app-emilio-cerecero',
  imports: [],
  templateUrl: './emilio-cerecero.html',
  styleUrl: './emilio-cerecero.scss'
})
export class EmilioCerecero {
  // Estado para controlar la clase `active` en la plantilla
  isActive = false;

  // Método utilitario para alternar el estado (puede llamarse desde la plantilla)
  toggleActive() {
    this.isActive = !this.isActive;
  }

}

