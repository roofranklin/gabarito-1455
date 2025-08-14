import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { AvailabilityPipe } from '../../pipes/availability.pipe';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe, AvailabilityPipe],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnChanges, OnDestroy {
  @Input() product: any;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['product']) {
      console.log('Produto mudou!', changes['product'].currentValue);
    }
  }

  ngOnDestroy() {
    console.log(`%c[ngOnDestroy] O componente de detalhe para '${this.product.name}' foi destruído! Limpando a casa...`, 'color: red; font-weight: bold;');
  }
}
