# Fuzzy Logic API

## Overview
This API provides functions and methods for implementing fuzzy logic in various applications including expert systems, control systems, and decision-making processes.

## Features
- Supports various fuzzy logic operations (AND, OR, NOT)
- Fuzzy rule evaluation
- Fuzzy inference system
- Extendable for custom fuzzy logic methods

## Getting Started
To use the Fuzzy Logic API:
1. **Installation**
   - Install via npm:
     ```bash
     npm install fuzzy-logic-api
     ```

2. **Basic Usage**
   - Import the API in your project:
     ```javascript
     const fuzzy = require('fuzzy-logic-api');
     ```
   - Create a basic fuzzy logic controller:
     ```javascript
     const controller = new fuzzy.Controller();
     // Add rules and evaluate
     ```

## Example
```javascript
const fuzzy = require('fuzzy-logic-api');

const controller = new fuzzy.Controller();

// Define inputs and outputs
controller.addInput('temperature');
controller.addOutput('fanSpeed');

// Define fuzzy rules
controller.addRule('if temperature is hot then fanSpeed is high');

// Evaluate the fuzzy logic
const output = controller.evaluate({ temperature: 'hot' });
console.log(output); // { fanSpeed: 'high' }
```

## Contributing
If you’d like to contribute to this project, please fork the repository and submit a pull request.

## License
This project is licensed under the MIT License.