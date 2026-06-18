import { Component } from '@angular/core';
import { EmpleadoComponent } from '../../components/empleado/empleado';

@Component({
  selector: 'app-empleados-list',
  standalone: true,
  imports: [EmpleadoComponent],
  templateUrl: './empleados-list.html',
  styleUrl: './empleados-list.css'
})
export class EmpleadosList {}