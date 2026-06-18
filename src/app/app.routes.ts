import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { EmpleadosList } from './pages/empleados-list/empleados-list';
import { EmpleadoDetalle } from './pages/empleado-detalle/empleado-detalle';
import { EmpleadoCrear } from './pages/empleado-crear/empleado-crear';
import { ProductoList } from './pages/producto-list/producto-list';
import { ProductoCrear } from './pages/producto-crear/producto-crear';
export const routes: Routes = [
  // HOME
  { path: '', component: Home},
  // EMPLEADOS
  { path: 'empleado', component: EmpleadosList },
  { path: 'empleado/:empleadoID', component: EmpleadoDetalle},
  { path: 'empleadocrear', component: EmpleadoCrear},
  { path: 'empleadocrear/:empleadoID', component: EmpleadoCrear},
  // PRODUCTOS
  { path: 'productos', component: ProductoList},
  { path: 'productocrear', component: ProductoCrear },
  { path: 'productocrear/:productoID', component: ProductoCrear },
  // RUTA NO ENCONTRADA
  { path: '**', redirectTo: '' }
];
