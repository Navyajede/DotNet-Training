import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription'
})
export class ShortDescriptionPipe implements PipeTransform {

  transform(description: string | null, limit: number = 100): string {

    if (!description) return 'No description available';

    const text = description.replace(/<[^>]*>/g, '');

    if (text.length <= limit) return text;

    return text.substring(0, limit) + '...';
  }

}
