import { Component } from '@angular/core';
import { Carrucel } from '../../components/carrucel/carrucel';
import { Tarjeta } from '../../components/tarjeta/tarjeta';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-home',
  imports: [Carrucel, Tarjeta, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
