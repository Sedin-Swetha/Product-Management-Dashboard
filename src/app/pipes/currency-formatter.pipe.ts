import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyFormatter',
  standalone: true,
  pure: true
})
export class CurrencyFormatterPipe implements PipeTransform {
  transform(value: number | null | undefined, currency: string = 'INR'): string {
    if (value === null || value === undefined) {
      return '₹0.00';
    }

    try {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(value);
    } catch (error) {
      console.error('Currency formatting error:', error);
      return '₹' + value.toString();
    }
  }
}