# Little Lemon Restaurant Website

A modern, responsive React-based website for Little Lemon Restaurant featuring online reservations, menu viewing, and contact information.

## Features

- Responsive design that works on desktop and mobile browsers
- Accessible to screen readers with proper ARIA labels and semantic HTML
- Form validation for the reservation system
- Unit tests for components
- Clean and maintainable code structure

## Technologies Used

- React.js
- React Router for navigation
- Formik and Yup for form handling and validation
- Jest and React Testing Library for unit testing
- CSS with media queries for responsive design

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Clone the repository:

   ```bash
   git clone [repository-url]
   cd little-lemon-website
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Running Tests

To run the test suite:

```bash
npm test
```

To run tests with coverage:

```bash
npm test -- --coverage
```

## Project Structure

```
src/
  ├── components/      # Reusable components
  ├── pages/          # Page components
  ├── styles/         # CSS files
  ├── hooks/          # Custom React hooks
  ├── utils/          # Helper functions
  ├── assets/         # Images and other static files
  └── __tests__/      # Test files
```

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- High contrast colors
- Screen reader friendly content

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For any additional questions or feedback, please contact us at [contact@littlelemon.com](mailto:contact@littlelemon.com)
