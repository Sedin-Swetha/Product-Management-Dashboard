import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PRODUCTS } from './data/mock-data';
import { Product } from './models/product.model';
import { ProductCardComponent } from './components/product-card/product-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    <div class="app-wrapper">
      <h1>Product Dashboard</h1>

      <div class="search-container">
        <input
          type="text"
          placeholder="Search products..."
          (input)="search.set($any($event.target).value)"
        />
      </div>

      <div *ngIf="filteredProducts().length === 0" class="no-products">
        No products match your search
      </div>

      <div class="container" *ngIf="filteredProducts().length > 0">
        <app-product-card
          *ngFor="let product of filteredProducts()"
          [product]="product">
        </app-product-card>
      </div>
    </div>
  `,
  styles: [`
    .app-wrapper {
      max-width: 1400px;
      margin: 0 auto;
    }

    .search-container {
      display: flex;
      justify-content: center;
      margin-bottom: 30px;
    }

    .search-container input {
      width: 100%;
      max-width: 400px;
      padding: 12px 16px;
      font-size: 16px;
      border: 2px solid #ddd;
      border-radius: 4px;
      transition: border-color 0.3s ease;
    }

    .search-container input:focus {
      outline: none;
      border-color: #4CAF50;
    }

    .container {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      justify-content: center;
    }

    .no-products {
      text-align: center;
      font-size: 18px;
      color: #666;
      padding: 40px 20px;
    }
  `]
})
export class AppComponent {

  products = signal<Product[]>(PRODUCTS);
  search = signal('');

  filteredProducts = computed(() => {
    return this.products().filter((p: Product) =>
      p.name.toLowerCase().includes(this.search().toLowerCase())
    );
  });
}