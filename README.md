# JavaScript Expressions Lab: Temperature Analysis

## Overview

This project implements temperature data analysis for a 30-day period in Rome, calculating average temperatures in both Celsius and Fahrenheit. The implementation demonstrates practical use of JavaScript expressions, operators, and variable assignments for unit conversion and statistical calculations.

## Project Description

The application processes mixed-unit temperature data (Celsius and Fahrenheit) and performs the following operations:

- **Data Storage**: Stores raw temperature readings for 30 days with mixed units
- **Unit Conversion**: Converts all temperatures to both Celsius and Fahrenheit using standard conversion formulas
- **Aggregation**: Calculates total temperatures in both units
- **Analysis**: Computes average temperatures in both units for statistical analysis

### Key Features

- Temperature conversion formulas:
  - Fahrenheit to Celsius: `(tempF - 32) × 5 ÷ 9`
  - Celsius to Fahrenheit: `(tempC × 9 ÷ 5) + 32`
- Computed variables: `tot_temperature_in_fahrenheit`, `tot_temperature_in_celsius`, `avg_temperature_in_fahrenheit`, `avg_temperature_in_celsius`
- Comprehensive test suite with 8 total test cases

## Installation

```bash
npm install
```

## Usage

### Running Tests

Execute the test suite to verify correctness:

```bash
npm test
```

### Executing the Script

Run the JavaScript file directly:

```bash
node index.js
```

## Project Structure

```
├── index.js              # Main implementation
├── package.json          # Project metadata and dependencies
├── test/
│   ├── indexTest.js      # Test specifications
│   └── helpers.js        # Test utilities
├── README.md             # This file
├── LICENSE.md            # License information
└── CONTRIBUTING.md       # Contribution guidelines
```

## Testing

The test suite validates:
- Accuracy of temperature conversions from Fahrenheit to Celsius
- Accuracy of temperature conversions from Celsius to Fahrenheit
- Correct calculation of total temperatures in both units
- Correct calculation of average temperatures in both units

All test cases must pass for successful completion.

## License

See LICENSE.md for license details.
