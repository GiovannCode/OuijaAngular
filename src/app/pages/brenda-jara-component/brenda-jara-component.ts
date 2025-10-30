import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-brenda-jara',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brenda-jara-component.html',
  styleUrls: ['./brenda-jara-component.scss'],
})
export class BrendaJaraComponent {
  mostrarTexto = false;

  mostrarSorpresa() {
    this.mostrarTexto = !this.mostrarTexto;
}
}