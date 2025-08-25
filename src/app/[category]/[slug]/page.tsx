import { CalculatorPage } from '@/components/CalculatorPage';
import { calculators } from '@/lib/calc/registry';
import { notFound } from 'next/navigation';

interface CalculatorPageProps {
  params: {
    category: string;
    slug: string;
  };
}

export default async function CalculatorPageRoute({ params }: CalculatorPageProps) {
  const { category, slug } = await params;
  
  // Find the calculator by slug
  const calculator = calculators.find(calc => calc.slug === slug);
  
  if (!calculator) {
    notFound();
  }
  
  // Create a version without the compute function for client-side
  const { compute, ...calculatorForClient } = calculator;

  return (
    <main className="min-h-screen bg-gray-50">
      <CalculatorPage calculator={calculatorForClient} />
    </main>
  );
}

// Generate static params for all calculators
export async function generateStaticParams() {
  return calculators.map((calculator) => ({
    category: calculator.category,
    slug: calculator.slug,
  }));
}
