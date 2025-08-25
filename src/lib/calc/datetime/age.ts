import { AgeInput, AgeOutput } from '../schemas';

export function computeAge(input: AgeInput): AgeOutput {
  const { birthDate, targetDate } = input;

  const birth = new Date(birthDate);
  const target = targetDate ? new Date(targetDate) : new Date();

  if (isNaN(birth.getTime())) {
    throw new Error('Invalid birth date');
  }

  if (isNaN(target.getTime())) {
    throw new Error('Invalid target date');
  }

  if (birth > target) {
    throw new Error('Birth date cannot be in the future');
  }

  // Calculate total days
  const totalDays = Math.floor((target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));

  // Calculate years, months, and days
  let years = target.getFullYear() - birth.getFullYear();
  let months = target.getMonth() - birth.getMonth();
  let days = target.getDate() - birth.getDate();

  // Adjust for negative months or days
  if (days < 0) {
    months--;
    const lastMonth = new Date(target.getFullYear(), target.getMonth(), 0);
    days += lastMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const description = `${years} years, ${months} months, ${days} days`;

  return {
    years,
    months,
    days,
    totalDays,
    description
  };
}
