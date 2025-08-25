import { TimeInput, TimeOutput } from '../schemas';

export function computeTime(input: TimeInput): TimeOutput {
  const { operation, time1, time2, days } = input;

  // Convert time strings to minutes for easier calculation
  function timeToMinutes(timeStr: string): number {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function minutesToTime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  }

  let resultMinutes = 0;
  let resultDays = 0;
  let description = '';

  switch (operation) {
    case 'add':
      const time1Minutes = timeToMinutes(time1);
      const time2Minutes = timeToMinutes(time2);
      resultMinutes = time1Minutes + time2Minutes;
      resultDays = Math.floor(resultMinutes / (24 * 60));
      resultMinutes = resultMinutes % (24 * 60);
      description = `${time1} + ${time2} = ${minutesToTime(resultMinutes)}`;
      if (resultDays > 0) {
        description += ` (${resultDays} day${resultDays > 1 ? 's' : ''})`;
      }
      break;

    case 'subtract':
      const startMinutes = timeToMinutes(time1);
      const endMinutes = timeToMinutes(time2);
      if (endMinutes < startMinutes) {
        resultMinutes = (24 * 60) - startMinutes + endMinutes;
        resultDays = -1;
      } else {
        resultMinutes = endMinutes - startMinutes;
      }
      description = `${time2} - ${time1} = ${minutesToTime(resultMinutes)}`;
      if (resultDays < 0) {
        description += ' (previous day)';
      }
      break;

    case 'add-days':
      const baseMinutes = timeToMinutes(time1);
      resultMinutes = baseMinutes + (days * 24 * 60);
      resultDays = Math.floor(resultMinutes / (24 * 60));
      resultMinutes = resultMinutes % (24 * 60);
      description = `${time1} + ${days} day${days > 1 ? 's' : ''} = ${minutesToTime(resultMinutes)}`;
      break;

    default:
      throw new Error('Invalid operation');
  }

  return {
    result: minutesToTime(resultMinutes),
    resultDays,
    description,
    operation
  };
}
