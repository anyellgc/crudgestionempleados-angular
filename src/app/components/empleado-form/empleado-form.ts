import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { Empleado } from '../../models/empleado';
import { EmpleadoService } from '../../services/empleado';

@Component({
  selector: 'app-empleado-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './empleado-form.html',
  styleUrl: './empleado-form.css'
})
export class EmpleadoForm implements OnInit {

  empleadoID: any;
  selectedEmpleado?: Empleado;

  empleadoForm: FormGroup;
  nombre: FormControl;
  puesto: FormControl;
  oficina: FormControl;
  salario: FormControl;

  constructor(
  private route: ActivatedRoute,
  private router: Router,
  public empleadoService: EmpleadoService
) {

  this.nombre = new FormControl('', Validators.required);

  this.puesto = new FormControl('', Validators.required);

  this.oficina = new FormControl('', Validators.required);

  this.salario = new FormControl('', [
    Validators.required,
    Validators.min(1000000),
    Validators.max(10000000)
  ]);

  this.empleadoForm = new FormGroup({
    name: this.nombre,
    position: this.puesto,
    office: this.oficina,
    salary: this.salario
  });
}

    

  ngOnInit(): void {

    this.empleadoID = this.route.snapshot.params['empleadoID'];

    if (this.empleadoID) {
      this.llamarEmpleado(this.empleadoID);
    }

  }

  llamarEmpleado(id: any): void {

    this.empleadoService.getEmpleado(id).subscribe({
      next: (data: any) => {

        this.selectedEmpleado = data;

        this.empleadoForm.patchValue({
          name: data.name,
          position: data.position,
          office: data.office,
          salary: data.salary
        });

      },

      error: (error: any) => {
        console.error('Error al obtener empleado', error);
      }
    });

  }

      handleSubmit(): void {

  if (this.empleadoID) {

    this.empleadoService.putEmpleado(
      this.empleadoID,
      this.empleadoForm.value
    ).subscribe({

      next: (data: any) => {

        console.log('Empleado actualizado', data);

        this.router.navigate(['/empleado']);

      },

      error: (error: any) => {

        console.error(
          'Error al actualizar empleado',
          error
        );

      }

    });

  } else {

    this.empleadoService.postEmpleado(
      this.empleadoForm.value
    ).subscribe({

      next: (data: any) => {

        console.log('Empleado creado', data);

        this.router.navigate(['/empleado']);

      },

      error: (error: any) => {

        console.error(
          'Error al crear empleado',
          error
        );

      }

    });

  }

}

}