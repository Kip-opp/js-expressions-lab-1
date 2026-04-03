# JavaScript Expressions Lab: Temperature Analysis

## Overview

This project demonstrates advanced JavaScript expression handling and temperature conversion algorithms. It processes a 30-day dataset of mixed-unit temperature readings, performing precise conversions between Celsius and Fahrenheit scales while computing statistical aggregates.

## Architecture

The implementation uses pure functional programming principles with immutable data transformations. Temperature conversions leverage standard formulas:
- **Fahrenheit to Celsius**: `(tempF - 32) × 5 ÷ 9`
- **Celsius to Fahrenheit**: `(tempC × 9 ÷ 5) + 32`

Core computations include:
- Unit normalization for consistent data processing
- Aggregate calculations (totals and averages)
- Modular export structure for testability

## Installation

```bash
npm install
```

## Usage

### Execution
```bash
node index.js
```

### Testing
```bash
npm test
```

The test suite validates conversion accuracy (±0.2 degrees tolerance) and statistical computations across all 30 data points.

## Project Structure

- `index.js`: Core implementation with conversion logic and calculations
- `test/`: Comprehensive test suite covering edge cases and accuracy
- `package.json`: Dependency management and scripts

## Performance Notes

- O(1) space complexity through direct variable assignments
- Optimized for readability and maintainability over micro-optimizations
- No external dependencies in core logic

## Development Best Practices

- Pure functions for conversions
- Descriptive variable naming following camelCase conventions
- Comprehensive test coverage ensuring numerical precision
- Modular structure supporting future extensions (e.g., additional units or statistical functions)