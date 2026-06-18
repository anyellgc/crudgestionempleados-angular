import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { ActivatedRoute } from '@angular/router';

import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.css'
})
export class ProductoForm implements OnInit {

  productoID: any;

  productoForm: FormGroup;

  nombre: FormControl;
  descripcion: FormControl;
  precio: FormControl;
  stock: FormControl;

  constructor(
    private route: ActivatedRoute,
    private productoService: ProductoService
  ) {

    this.nombre = new FormControl('', Validators.required);

    this.descripcion = new FormControl('', Validators.required);

    this.precio = new FormControl('', [
      Validators.required,
      Validators.min(1)
    ]);

    this.stock = new FormControl('', [
      Validators.required,
      Validators.min(0)
    ]);

    this.productoForm = new FormGroup({
      nombre: this.nombre,
      descripcion: this.descripcion,
      precio: this.precio,
      stock: this.stock
    });

  }

  ngOnInit(): void {

    this.productoID = this.route.snapshot.params['productoID'];

    if (this.productoID) {
      this.cargarProducto(this.productoID);
    }

  }

  cargarProducto(id: string): void {

    this.productoService.getProducto(id).subscribe({

      next: (data: any) => {

        this.productoForm.patchValue({
          nombre: data.nombre,
          descripcion: data.descripcion,
          precio: data.precio,
          stock: data.stock
        });

      },

      error: (error: any) => {
        console.error(error);
      }

    });

  }

  handleSubmit(): void {

    if (this.productoID) {

      this.productoService.putProducto(
        this.productoID,
        this.productoForm.value
      ).subscribe({

        next: (data) => {
          console.log('Producto actualizado', data);
        },

        error: (error) => {
          console.error(error);
        }

      });

    } else {

      this.productoService.postProducto(
        this.productoForm.value
      ).subscribe({

        next: (data) => {
          console.log('Producto creado', data);
        },

        error: (error) => {
          console.error(error);
        }

      });

    }

    this.productoForm.reset();

  }

}