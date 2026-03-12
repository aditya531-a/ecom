# E-Payment Comparison Tool

## Overview
The E-Payment Comparison Tool is a web application designed to help users compare various e-payment options such as UPI, Net Banking, and Credit Cards. The tool evaluates these payment methods based on fees, transaction speed, and availability, providing users with a clear understanding of their options.

## Features
- Compare multiple payment methods side by side.
- View detailed information about each payment method.
- Interactive charts to visualize comparisons.
- User-friendly interface with responsive design.

## Technologies Used
- **Backend**: Node.js with Express framework
- **Frontend**: HTML, CSS, JavaScript
- **Templating Engine**: EJS
- **Data Storage**: JSON files for sample data
- **Testing**: Jest for unit testing

## Project Structure
```
e-payment-comparison-tool
├── src
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── services
│   ├── data
│   ├── middleware
│   └── app.js
├── public
│   ├── css
│   ├── js
│   └── index.html
├── views
│   ├── partials
│   ├── index.ejs
│   ├── compare.ejs
│   └── details.ejs
├── config
│   └── default.js
├── tests
│   ├── controllers
│   └── services
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup Instructions
1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd e-payment-comparison-tool
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Application**
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:3000`.

4. **Environment Variables**
   Copy the `.env.example` file to `.env` and fill in the required environment variables.

## Usage
- Navigate to the home page to view available payment methods.
- Use the comparison feature to analyze different payment options.
- Click on a payment method to view detailed information.

## Testing
To run the tests, use the following command:
```bash
npm test
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.