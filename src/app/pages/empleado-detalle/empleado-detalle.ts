import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { EmpleadoService } from '../../services/empleado';

@Component({
  selector: 'app-empleado-detalle',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './empleado-detalle.html',
  styleUrl: './empleado-detalle.css'
})
export class EmpleadoDetalle implements OnInit {

  selectedEmpleado: any = {};

  constructor(
    private route: ActivatedRoute,
    private empleadoService: EmpleadoService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('empleadoID');

    console.log('ID recibido:', id);

    if (!id) {
      return;
    }

    this.empleadoService.getEmpleado(id).subscribe({

      next: (data: any) => {

        console.log('DATOS RECIBIDOS:', data);

        this.selectedEmpleado = data;

        console.log(
          'selectedEmpleado después de asignar:',
          this.selectedEmpleado
        );

        this.cd.detectChanges();

      },

      error: (err: any) => {

        console.error(
          'Error obteniendo empleado:',
          err
        );

      }

    });

  }

}