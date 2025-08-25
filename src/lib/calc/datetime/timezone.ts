import { TimeZoneInput, TimeZoneOutput } from '../schemas';

export function computeTimeZone(input: TimeZoneInput): TimeZoneOutput {
  const { time, fromZone, toZone, date } = input;

  // Simple time zone offsets (in hours)
  const timeZones: Record<string, number> = {
    'UTC': 0,
    'EST': -5,
    'CST': -6,
    'MST': -7,
    'PST': -8,
    'GMT': 0,
    'CET': 1,
    'EET': 2,
    'JST': 9,
    'AEST': 10,
    'IST': 5.5
  };

  if (!timeZones[fromZone]) {
    throw new Error(`Unknown time zone: ${fromZone}`);
  }

  if (!timeZones[toZone]) {
    throw new Error(`Unknown time zone: ${toZone}`);
  }

  // Parse time
  const [hours, minutes] = time.split(':').map(Number);
  if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new Error('Invalid time format. Use HH:MM format.');
  }

  // Calculate time difference
  const timeDiff = timeZones[toZone] - timeZones[fromZone];
  
  // Convert to target time zone
  let targetHours = hours + timeDiff;
  let targetMinutes = minutes;
  let dayOffset = 0;

  // Handle day overflow/underflow
  if (targetHours >= 24) {
    targetHours -= 24;
    dayOffset = 1;
  } else if (targetHours < 0) {
    targetHours += 24;
    dayOffset = -1;
  }

  const convertedTime = `${targetHours.toString().padStart(2, '0')}:${targetMinutes.toString().padStart(2, '0')}`;
  
  // Format time difference
  const timeDiffStr = timeDiff >= 0 ? `+${timeDiff}` : `${timeDiff}`;

  return {
    originalTime: time,
    convertedTime,
    fromZone,
    toZone,
    timeDifference: `${timeDiffStr} hours`
  };
}
