import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProductoCard } from '../../components/producto-card/producto-card';
import { Producto } from '../../models/producto/producto';

@Component({
  selector: 'app-productos',
  imports: [CommonModule,ProductoCard],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
    productos: Producto[] = [
{ id: 1, nombre: 'Botines Fútbol Nike Zoom Mercurial Superfly 9', precio:112000, descripcion: 'Talle 40,41,42', imagen: 'img/botines air zoom 1.jpg' },
{ id: 2, nombre: 'Botines Fútbol Nike Mercurial Vapor 16', precio: 150000, descripcion: 'Talle 39,41,43', imagen: 'img/vaapor.jpg' },
{ id: 3, nombre: 'Botines de Fútbol Adidas Predator', precio: 186000, descripcion: 'Talle 39,40,41,43', imagen: 'img/adidas-predator-.webp' },
{ id: 4, nombre: 'Botines Nike Zoom Mercurial Superfly 9 Academy FG ', precio: 230000, descripcion: 'Talle 38,39,41,43,45', imagen: 'img/mercurial.jpg' },
{ id: 1, nombre: 'Botines Nike Phantom GX 3 Elite SG', precio:180000, descripcion: 'Talle 39,40,41,42', imagen: 'img/phanttomm.webp' },
{ id: 1, nombre: 'Botines Adidas F50 FG', precio:160000, descripcion: 'Talle 40,41,42', imagen: 'img/f50.webp' },
];

   onAgregar(producto: any) {
    console.log(producto);
  }
}
