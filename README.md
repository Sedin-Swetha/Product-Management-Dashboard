# ProductDashboard

A modern Angular 21 product dashboard application with search, filtering, rating, and real-time currency formatting.

## Features

✨ **Key Features:**
- Search and filter products in real-time
- View product cards with images and details
- Interactive star rating system
- Currency formatting (INR)
- Time-ago pipe for display relative dates
- Stock status indicator
- Responsive design

## Prerequisites

Make sure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v10.9.7 or higher) - Comes with Node.js

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd product-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Application

### Development Server

To start a local development server, run:

```bash
npm start
```

Or alternatively:

```bash
ng serve
```

Once the server is running, open your browser and navigate to **http://localhost:4200/**. The application will automatically reload whenever you modify any of the source files.

## Building for Production

To build the project for production, run:

```bash
npm run build
```

This will compile your project and store the build artifacts in the `dist/` directory. The production build is optimized for performance and speed.

## Running Tests

To execute unit tests with [Vitest](https://vitest.dev/), use:

```bash
npm test
```

## Project Structure

```
product-dashboard/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── product-card/
│   │   │   └── star-rating/
│   │   ├── data/
│   │   │   └── mock-data.ts
│   │   ├── models/
│   │   │   └── product.model.ts
│   │   ├── pipes/
│   │   │   ├── currency-formatter.pipe.ts
│   │   │   └── time-ago.pipe.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
└── tsconfig.json
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests |
| `npm run watch` | Build in watch mode |

## API & Dependencies

- **Angular**: ^21.2.0
- **RxJS**: ~7.8.0
- **TypeScript**: ~5.9.2
- **Express**: ^5.1.0 (for SSR)

## Technologies Used

- **Angular 21** - Progressive web framework
- **TypeScript** - Typed JavaScript
- **Signals** - Angular's new reactive API
- **Computed** - Automatic dependency tracking
- **Standalone Components** - Modern component structure
- **Custom Pipes** - Time-ago and currency formatting
- **CSS** - Responsive styling

## Features Details

### Product Card Component
- Displays product information with images
- Shows stock status with color indicators
- Interactive star rating system
- Formatted pricing display

### Search Functionality
- Real-time product search
- Case-insensitive filtering
- Dynamic result display

### Pipes
- **CurrencyFormatterPipe**: Formats numbers as INR currency
- **TimeAgoPipe**: Displays relative time (e.g., "2 hours ago")

## Troubleshooting

If you encounter any issues:

1. **Clear dependencies**: Delete `node_modules` and `package-lock.json`, then run `npm install`
2. **Clear cache**: Run `ng cache clean`
3. **Check Node version**: Ensure you're using Node.js 18+
4. **Port already in use**: Change the port with `ng serve --port 4201`

## License

This project is open source and available under the MIT License.

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
