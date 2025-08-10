import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'date',
  standalone: true,
})
export class DatePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) {
      return '';
    }

    const eventDate = new Date(value);
    console.log(eventDate);
    const today = new Date();
    const tomorrow = new Date(today);
    const yesterday = new Date(today);

    today.setHours(0, 0, 0, 0);
    tomorrow.setDate(today.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    yesterday.setDate(today.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);

    // console.log('today', today);
    // console.log('event', eventDate);
    const todayStr = today.toISOString().split('T')[0];
    // console.log(todayStr);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    const eventDateStr = eventDate.toISOString().split('T')[0];
    // console.log('event', eventDateStr);
    if (eventDateStr === todayStr) {
      return 'Today';
    } else if (eventDateStr === tomorrowStr) {
      return 'Tomorrow';
    } else if (eventDateStr === yesterdayStr) {
      return 'Yesterday';
    } else {
      return eventDate.toLocaleDateString();
    }
  }
}
