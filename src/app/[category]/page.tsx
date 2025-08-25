import Link from 'next/link';
import { calculators } from '@/lib/calc/registry';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  
  // Get all calculators in this category
  const categoryCalculators = calculators.filter(calc => calc.category === category);
  
  if (categoryCalculators.length === 0) {
    notFound();
  }
  
  const categoryNames: Record<string, string> = {
    finance: 'Finance',
    health: 'Health & Fitness',
    math: 'Mathematics',
    converter: 'Converters',
    construction: 'Construction',
    datetime: 'Date & Time'
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {categoryNames[category] || category} Calculators
          </h1>
          <p className="text-gray-600">
            Browse our collection of {category} calculators
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryCalculators.map((calculator) => (
            <Link
              key={calculator.id}
              href={`/${category}/${calculator.slug}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {calculator.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4">
                {calculator.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-blue-600 text-sm font-medium">
                  Use Calculator →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

// Generate static params for all categories
export async function generateStaticParams() {
  const categories = [...new Set(calculators.map(calc => calc.category))];
  return categories.map((category) => ({
    category,
  }));
}
