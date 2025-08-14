import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  getProducts() {
    return [
      {
        id: 1,
        name: 'Produto 1',
        description: 'Descrição do Produto 1',
        price: 100,
        launchDate: new Date('2023-01-15'),
        available: true
      },
      {
        id: 2,
        name: 'Produto 2',
        description: 'Descrição do Produto 2',
        price: 250.50,
        launchDate: new Date('2023-03-20'),
        available: false
      },
      {
        id: 3,
        name: 'Produto 3',
        description: 'Descrição do Produto 3',
        price: 89.99,
        launchDate: new Date('2023-05-10'),
        available: true
      }
    ];
  }
}
