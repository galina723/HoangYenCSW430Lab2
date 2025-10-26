import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './src/styles/style';

const App = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [operator, setOperator] = useState('');
  const [firstValue, setFirstValue] = useState('');

  const handleNumberInput = (num: string) => {
    if (displayValue === '0') {
      setDisplayValue(num.toString());
    } else {
      setDisplayValue(displayValue + num);
    }
  };

  const handleOperatorInput = (op: string) => {
    setOperator(op);
    setFirstValue(displayValue);
    setDisplayValue('0');
  };

  const handleEqual = () => {
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(displayValue);
    let result: string | number = 0;

    switch (operator) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '/':
        result = num2 !== 0 ? num1 / num2 : 'Error';
        break;
      default:
        return;
    }

    setDisplayValue(result.toString());
    setOperator('null');
    setFirstValue('');
  };

  const handleClear = () => {
    setDisplayValue('0');
    setOperator('null');
    setFirstValue('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{displayValue}</Text>
      </View>

      <View style={styles.row}>
        {['7', '8', '9'].map(n => (
          <TouchableOpacity
            key={n}
            style={styles.button}
            onPress={() => handleNumberInput(n)}
          >
            <Text style={styles.buttonText}>{n}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.operatorButton}
          onPress={() => handleOperatorInput('/')}
        >
          <Text style={styles.operatorText}>÷</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        {['4', '5', '6'].map(n => (
          <TouchableOpacity
            key={n}
            style={styles.button}
            onPress={() => handleNumberInput(n)}
          >
            <Text style={styles.buttonText}>{n}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.operatorButton}
          onPress={() => handleOperatorInput('*')}
        >
          <Text style={styles.operatorText}>×</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        {['1', '2', '3'].map(n => (
          <TouchableOpacity
            key={n}
            style={styles.button}
            onPress={() => handleNumberInput(n)}
          >
            <Text style={styles.buttonText}>{n}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.operatorButton}
          onPress={() => handleOperatorInput('-')}
        >
          <Text style={styles.operatorText}>−</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.button, styles.zeroButton]}
          onPress={() => handleNumberInput('0')}
        >
          <Text style={styles.buttonText}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.operatorButton}
          onPress={() => handleOperatorInput('+')}
        >
          <Text style={styles.operatorText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.equalButton} onPress={handleEqual}>
          <Text style={styles.equalText}>=</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearText}>C</Text>
      </TouchableOpacity>
    </View>
  );
};

export default App;
