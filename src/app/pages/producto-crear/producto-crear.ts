import { Component } from '@angular/core';
import { ProductoForm } from '../../components/producto-form/producto-form';

@Component({
  selector: 'app-producto-crear',
  standalone: true,
  imports: [ProductoForm],
  templateUrl: './producto-crear.html',
  styleUrl: './producto-crear.css'
})
export class ProductoCrear {}