# OpenCalc Pro 🧮

A comprehensive calculator suite with **53+ calculators** across multiple categories, built with Next.js, TypeScript, and Tailwind CSS.

## 🌟 Features

- **53+ Calculators** across 6 categories
- **Real-time Search** with fuzzy matching
- **Responsive Design** with modern UI/UX
- **TypeScript** for type safety
- **Unit Testing** with Vitest
- **SEO Optimized** with meta tags and structured data

## 📊 Calculator Categories

### 💰 Finance (11 calculators)
- Mortgage Payment Calculator
- Compound Interest Calculator
- Savings Calculator
- Loan Comparison Calculator
- ROI Calculator
- Simple Interest Calculator
- Depreciation Calculator
- Break-Even Analysis Calculator
- Amortization Calculator
- Present Value Calculator
- Future Value Calculator

### 🏃‍♂️ Health & Fitness (9 calculators)
- BMI Calculator
- BMR & TDEE Calculator
- Body Fat Calculator
- Daily Calorie Calculator
- Macronutrient Calculator
- Heart Rate Zone Calculator
- Ideal Weight Calculator
- Body Fat Percentage Calculator
- Waist-to-Hip Ratio Calculator

### 📐 Mathematics (12 calculators)
- Percentage Change Calculator
- GCD & LCM Calculator
- Prime Factorization Calculator
- Statistics Calculator
- Area Calculator
- Volume Calculator
- Percentage Calculator
- Fraction Calculator
- Scientific Calculator
- Permutation & Combination Calculator
- Probability Calculator
- Standard Deviation Calculator

### 🔄 Converters (9 calculators)
- Temperature Converter
- Data Storage Units Converter
- Weight Converter
- Speed Converter
- Pressure Converter
- Energy Converter
- Length Converter
- Currency Converter
- Number Base Converter

### 🏗️ Construction (5 calculators)
- Concrete Calculator
- Paint Calculator
- Flooring Calculator
- Roofing Calculator
- Deck Calculator

### ⏰ Date & Time (4 calculators)
- Date Difference Calculator
- Time Calculator
- Age Calculator
- Time Zone Converter

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/open-calc-pro.git
   cd open-calc-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage

## 🏗️ Project Structure

```
open-calc-pro/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── [category]/         # Dynamic category pages
│   │   ├── [category]/[slug]/  # Dynamic calculator pages
│   │   ├── search/             # Search page
│   │   └── page.tsx            # Home page
│   ├── components/             # React components
│   │   ├── CalculatorForm.tsx
│   │   ├── CalculatorResults.tsx
│   │   └── CalculatorPage.tsx
│   ├── lib/                    # Core library
│   │   ├── calc/               # Calculator implementations
│   │   │   ├── engine.ts       # Calculator engine
│   │   │   ├── registry.ts     # Calculator registry
│   │   │   ├── schemas.ts      # TypeScript schemas
│   │   │   ├── units.ts        # Unit conversion system
│   │   │   ├── format.ts       # Number formatting
│   │   │   ├── finance/        # Financial calculators
│   │   │   ├── health/         # Health calculators
│   │   │   ├── math/           # Math calculators
│   │   │   ├── converter/      # Unit converters
│   │   │   ├── construction/   # Construction calculators
│   │   │   └── datetime/       # Date/time calculators
│   │   ├── search/             # Search functionality
│   │   └── seo/                # SEO utilities
│   └── test/                   # Unit tests
├── public/                     # Static assets
└── package.json
```

## 🧪 Testing

The project includes comprehensive unit tests for all calculators:

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 🎨 Technologies Used

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Testing**: Vitest + Testing Library
- **Search**: Fuse.js for fuzzy search
- **Validation**: Zod for schema validation
- **Math**: Math.js for complex calculations

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🔍 Search Functionality

- **Fuzzy Search**: Find calculators even with typos
- **Category Filtering**: Search within specific categories
- **Real-time Results**: Instant search results as you type

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-calculator`)
3. Commit your changes (`git commit -m 'Add amazing calculator'`)
4. Push to the branch (`git push origin feature/amazing-calculator`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Next.js and React
- Styled with Tailwind CSS
- Icons from Heroicons
- Math calculations powered by Math.js

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**OpenCalc Pro** - Your comprehensive calculator suite! 🧮✨
