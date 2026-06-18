import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Empleado } from '../models/empleado';

@Injectable({
  providedIn: 'root',
})
export class EmpleadoService {

  readonly URL_API = 'http://localhost:3000/api/empleados';

  empleados: Empleado[];
  selectedEmpleado: Empleado;

  constructor(private http: HttpClient) {
    this.empleados = [];
    this.selectedEmpleado = new Empleado();
  }

  // Obtener todos los empleados
  getEmpleados() {
    return this.http.get<Empleado[]>(this.URL_API);
  }

  // Obtener un empleado por ID
  getEmpleado(id: any) {
    return this.http.get<Empleado>(
      `${this.URL_API}/${id}`
    );
  }

  // Crear empleado
  postEmpleado(empleado: Empleado) {
    return this.http.post(
      this.URL_API,
      empleado
    );
  }

  // Actualizar empleado
  putEmpleado(id: any, empleado: Empleado) {
    return this.http.put(
      `${this.URL_API}/${id}`,
      empleado
    );
  }

  // Eliminar empleado
  deleteEmpleado(id: any) {
    return this.http.delete(
      `${this.URL_API}/${id}`
    );
  }

}

export { Empleado };
