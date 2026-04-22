import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { StarRatingComponent } from '../star-rating/star-rating.component';
import { CurrencyFormatterPipe } from '../../pipes/currency-formatter.pipe';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [
    CommonModule,
    StarRatingComponent,
    CurrencyFormatterPipe,
    TimeAgoPipe
  ],
  template: `
    <div class="card"
         [ngClass]="{'low-stock': product.stockCount < 3}">

      <div class="image-container">
        <img [src]="product.image" [alt]="product.name" />
      </div>

      <div class="card-content">
        <h3>{{ product.name }}</h3>

        <p class="price">{{ product.price | currencyFormatter:'INR' }}</p>

        <p class="description">{{ product.description }}</p>

        <p class="added-date">Added: {{ product.addedDate | timeAgo }}</p>

        <div class="stock-status" [ngClass]="product.stockCount < 3 ? 'low' : 'in-stock'">
          Stock: {{ product.stockCount }}
        </div>

        <app-star-rating
          [rating]="product.rating"
          (ratingChange)="updateRating($event)">
        </app-star-rating>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      padding: 15px;
      width: 220px;
      background: white;
      transition: all 0.3s ease;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .card.low-stock {
      border-color: #ff6b6b;
    }

    .image-container {
      width: 100%;
      height: 150px;
      margin-bottom: 10px;
      overflow: hidden;
      border-radius: 4px;
      background: #f9f9f9;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .card-content {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    h3 {
      font-size: 16px;
      color: #333;
      margin: 0;
    }

    .price {
      font-weight: bold;
      color: #4CAF50;
      font-size: 18px;
      margin: 0;
    }

    .description {
      font-size: 13px;
      color: #666;
      margin: 0;
      line-height: 1.4;
    }

    .added-date {
      font-size: 12px;
      color: #999;
      margin: 0;
    }

    .stock-status {
      padding: 6px 10px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: bold;
      text-align: center;
    }

    .stock-status.in-stock {
      background-color: #d4edda;
      color: #155724;
    }

    .stock-status.low {
      background-color: #f8d7da;
      color: #721c24;
    }

    app-star-rating {
      display: block;
      margin-top: 10px;
    }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;

  updateRating(value: number) {
    this.product.rating = value;
  }
}