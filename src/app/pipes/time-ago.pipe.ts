import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
  standalone: true,
  pure: false
})
export class TimeAgoPipe implements PipeTransform {

  transform(value: Date): string {
    const now = Date.now();
    const diff = Math.floor((now - new Date(value).getTime()) / 1000);

    if (diff < 60) return diff + ' seconds ago';
    if (diff < 3600) return Math.floor(diff / 60) + ' minutes ago';
    if (diff < 86400) return Math.floor(diff / 3600) + ' hours ago';

    return Math.floor(diff / 86400) + ' days ago';
  }
}