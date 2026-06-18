import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { EmpleadoService } from '../../services/empleado';
import { Empleado } from '../../models/empleado';

@Component({
  selector: 'app-empleado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './empleado.html',
  styleUrl: './empleado.css',
})
export class EmpleadoComponent implements OnInit {

  constructor(public empleadoService: EmpleadoService) {}

  ngOnInit(): void {
    this.getEmpleados();
  }

  getEmpleados(): void {

    console.log('Consultando API...');

    this.empleadoService.getEmpleados().subscribe({
      next: (data: Empleado[]) => {

        console.log('Datos recibidos:', data);

        this.empleadoService.empleados = data;

        console.log('Empleados guardados:', this.empleadoService.empleados);

        console.log(
          'Length después de asignar:',
          this.empleadoService.empleados.length
        );

      },
      error: (err: any) => {
        console.error('Error API:', err);
      }
    });
  }

  deleteEmpleado(id: any): void {
    this.empleadoService.deleteEmpleado(id).subscribe({
      next: () => {
        this.getEmpleados();
      },
      error: (error: any) => {
        console.error('Error al eliminar empleado:', error);
      }
    });
  }
}