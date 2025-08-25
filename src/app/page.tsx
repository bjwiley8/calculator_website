import Link from 'next/link';
import { calculators } from '@/lib/calc/registry';

export default function Home() {
  // Group calculators by category
  const calculatorsByCategory = calculators.reduce((acc, calculator) => {
    if (!acc[calculator.category]) {
      acc[calculator.category] = [];
    }
    acc[calculator.category].push(calculator);
    return acc;
  }, {} as Record<string, typeof calculators>);

  const categoryNames: Record<string, string> = {
    finance: 'Finance',
    health: 'Health & Fitness',
    math: 'Mathematics',
    converter: 'Converters',
    construction: 'Construction',
    datetime: 'Date & Time'
  };

  const categoryOrder = ['finance', 'health', 'math', 'converter', 'construction', 'datetime'];

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            OpenCalc Pro
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your comprehensive calculator suite with {calculators.length} calculators across all categories
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              href="/search"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Search Calculators
            </Link>
            <Link
              href="/finance"
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Browse by Category
            </Link>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="space-y-12">
          {categoryOrder.map((category) => {
            const categoryCalculators = calculatorsByCategory[category];
            if (!categoryCalculators) return null;

            return (
              <section key={category}>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {categoryNames[category]}
                  </h2>
                  <Link
                    href={`/${category}`}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View All ({categoryCalculators.length}) →
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryCalculators.slice(0, 6).map((calculator) => (
                    <Link
                      key={calculator.id}
                      href={`/${category}/${calculator.slug}`}
                      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {calculator.title}
                      </h3>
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

                {categoryCalculators.length > 6 && (
                  <div className="text-center mt-6">
                    <Link
                      href={`/${category}`}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View {categoryCalculators.length - 6} more {category} calculators →
                    </Link>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {calculators.length}
              </div>
              <div className="text-gray-600">Calculators</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {Object.keys(calculatorsByCategory).length}
              </div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">
                100%
              </div>
              <div className="text-gray-600">Free to Use</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
