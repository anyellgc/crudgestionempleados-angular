import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './producto-list.html',
  styleUrl: './producto-list.css'
})
export class ProductoList implements OnInit {

  constructor(
    public productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.getProductos();
  }

  getProductos(): void {

    console.log('Consultando productos...');

    this.productoService.getProductos().subscribe({

      next: (data: any) => {

        console.log('Productos:', data);

        this.productoService.productos = data;

      },

      error: (error: any) => {
        console.error(error);
      }

    });

  }

  deleteProducto(id: string): void {

    if (!confirm('¿Desea eliminar este producto?')) {
      return;
    }

    this.productoService.deleteProducto(id).subscribe({

      next: () => {
        this.getProductos();
      },

      error: (error: any) => {
        console.error(error);
      }

    });

  }

}