import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat'
})
export class RuntimeFormatPipe implements PipeTransform {

  transform(minutes: number | null): string {

    if (minutes === null || minutes <= 0) return 'Not Available';

    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours === 0) return `${mins} mins`;
    if (mins === 0) return `${hours} hrs`;

    return `${hours} hr ${mins} mins`;
  }

}
