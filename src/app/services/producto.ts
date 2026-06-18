import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  readonly URL_API =
    'http://localhost:3000/api/productos';

  productos: Producto[];
  selectedProducto: Producto;

  constructor(private http: HttpClient) {

    this.productos = [];

    this.selectedProducto = new Producto();

  }

  getProductos() {
    return this.http.get<Producto[]>(this.URL_API);
  }

  getProducto(id: string) {
    return this.http.get<Producto>(
      `${this.URL_API}/${id}`
    );
  }

  postProducto(producto: Producto) {
    return this.http.post(
      this.URL_API,
      producto
    );
  }

  putProducto(id: string, producto: Producto) {
    return this.http.put(
      `${this.URL_API}/${id}`,
      producto
    );
  }

  deleteProducto(id: string) {
    return this.http.delete(
      `${this.URL_API}/${id}`
    );
  }

}