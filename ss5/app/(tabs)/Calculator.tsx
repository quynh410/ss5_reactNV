import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(0);
  const [operation, setOperation] = useState('');
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const handleNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperation = (op: string) => {
    setPreviousValue(parseFloat(display));
    setOperation(op);
    setWaitingForNewValue(true);
  };

  const handleEquals = () => {
    const currentValue = parseFloat(display);
    let result = 0;

    switch (operation) {
      case '+':
        result = previousValue + currentValue;
        break;
      case '-':
        result = previousValue - currentValue;
        break;
      case '*':
        result = previousValue * currentValue;
        break;
      case '/':
        result = currentValue !== 0 ? previousValue / currentValue : 0;
        break;
      default:
        return;
    }

    setDisplay(result.toString());
    setOperation('');
    setWaitingForNewValue(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(0);
    setOperation('');
    setWaitingForNewValue(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.display}>{display}</Text>
      </View>
      
      <View style={styles.buttonsContainer}>
        {/* Hàng 1: AC, +/-, %, ÷ */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.functionButton} onPress={handleClear}>
            <Text style={styles.functionButtonText}>AC</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.functionButton} onPress={() => {}}>
            <Text style={styles.functionButtonText}>+/-</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.functionButton} onPress={() => {}}>
            <Text style={styles.functionButtonText}>%</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.operationButton} onPress={() => handleOperation('/')}>
            <Text style={styles.operationButtonText}>÷</Text>
          </TouchableOpacity>
        </View>

        {/* Hàng 2: 7, 8, 9, × */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('7')}>
            <Text style={styles.numberButtonText}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('8')}>
            <Text style={styles.numberButtonText}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('9')}>
            <Text style={styles.numberButtonText}>9</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.operationButton} onPress={() => handleOperation('*')}>
            <Text style={styles.operationButtonText}>×</Text>
          </TouchableOpacity>
        </View>

        {/* Hàng 3: 4, 5, 6, - */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('4')}>
            <Text style={styles.numberButtonText}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('5')}>
            <Text style={styles.numberButtonText}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('6')}>
            <Text style={styles.numberButtonText}>6</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.operationButton} onPress={() => handleOperation('-')}>
            <Text style={styles.operationButtonText}>-</Text>
          </TouchableOpacity>
        </View>

        {/* Hàng 4: 1, 2, 3, + */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('1')}>
            <Text style={styles.numberButtonText}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('2')}>
            <Text style={styles.numberButtonText}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('3')}>
            <Text style={styles.numberButtonText}>3</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.operationButton} onPress={() => handleOperation('+')}>
            <Text style={styles.operationButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Hàng 5: icon, 0, ,, = */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.functionButton} onPress={() => {}}>
            <Text style={styles.functionButtonText}>📱</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.zeroButton} onPress={() => handleNumber('0')}>
            <Text style={styles.numberButtonText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.numberButton} onPress={() => handleNumber('.')}>
            <Text style={styles.numberButtonText}>,</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.operationButton} onPress={handleEquals}>
            <Text style={styles.operationButtonText}>=</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  display: {
    fontSize: 64,
    color: '#FFFFFF',
    textAlign: 'right',
    fontWeight: '200',
  },
  buttonsContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
  numberButton: {
    width: 80,
    height: 80,
    backgroundColor: '#333333',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberButtonText: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '400',
  },
  functionButton: {
    width: 80,
    height: 80,
    backgroundColor: '#A6A6A6',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  functionButtonText: {
    fontSize: 28,
    color: '#000000',
    fontWeight: '500',
  },
  operationButton: {
    width: 80,
    height: 80,
    backgroundColor: '#FF9500',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  operationButtonText: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  zeroButton: {
    width: 168, // 2 cột
    height: 80,
    backgroundColor: '#333333',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
