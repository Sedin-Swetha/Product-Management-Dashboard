import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="star-rating">
      <span *ngFor="let star of stars; let i = index"
            (click)="rate(i + 1)"
            (keydown.enter)="rate(i + 1)"
            (keydown.space)="rate(i + 1)"
            [ngClass]="{'filled': i < rating, 'empty': i >= rating}"
            role="button"
            tabindex="0"
            [attr.aria-label]="'Rate ' + (i + 1) + ' stars'">
        ★
      </span>
      <span class="rating-value" *ngIf="rating > 0">{{ rating }}/5</span>
    </div>
  `,
  styles: [`
    .star-rating {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    span[role="button"] {
      cursor: pointer;
      font-size: 20px;
      transition: all 0.2s ease;
      line-height: 1;
    }

    span[role="button"]:hover {
      transform: scale(1.2);
    }

    .filled {
      color: #ffc107;
    }

    .empty {
      color: #ddd;
    }

    .rating-value {
      font-size: 12px;
      color: #666;
      margin-left: 4px;
    }
  `]
})
export class StarRatingComponent {
  @Input() rating: number = 0;
  @Output() ratingChange = new EventEmitter<number>();

  stars = [1,2,3,4,5];

  rate(value: number) {
    this.ratingChange.emit(value);
  }
}