import Input from './components/Input';
import Button from './components/Button';

import { Container, Content, Row } from './styles';
import { useState } from 'react';

const App = () => {
  const [expression, setExpression] = useState('');
  const [currentNumber, setCurrentNumber] = useState('0');
  const [history, setHistory] = useState([]);

  const handleClear = () => {
    setExpression('');
    setCurrentNumber('0');
  };

  const handleAddNumber = (num) => {
    if (currentNumber === '0') {
      setCurrentNumber(num);
      setExpression(prev => prev + num);
    } else {
      setCurrentNumber(prev => prev + num);
      setExpression(prev => prev + num);
    }
  };

  const handleAddDot = () => {
    if (!currentNumber.includes('.')) {
      setCurrentNumber(prev => prev + '.');
      setExpression(prev => prev + '.');
    }
  };

  const handleOperation = (op) => {
    setExpression(prev => prev + ` ${op} `);
    setCurrentNumber('0');
  };

  const handlePercent = () => {
    const percentValue = Number(currentNumber) / 100;
    
    // substitui apenas o último número na expressão
    const newExpression = expression.replace(
      new RegExp(`${currentNumber}$`),
      percentValue
    );

    setCurrentNumber(String(percentValue));
    setExpression(newExpression);
  };

  const handleEquals = () => {
    try {
      const result = eval(expression); // usa precedência automática

      const historyEntry = `${expression} = ${result}`;

      setHistory(prev => [historyEntry, ...prev]);
      setCurrentNumber(String(result));
      setExpression(String(result));
    } catch {
      setCurrentNumber('Erro');
    }
  };

  return (
    <Container>
      <Content>
        <Input value={currentNumber} />

        <Row>
          <Button label="%" onClick={handlePercent} />
          <Button label="c" onClick={handleClear} />
          <Button label="x" onClick={() => handleOperation('*')} />
          <Button label="/" onClick={() => handleOperation('/')} />
        </Row>

        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')} />
          <Button label="8" onClick={() => handleAddNumber('8')} />
          <Button label="9" onClick={() => handleAddNumber('9')} />
          <Button label="-" onClick={() => handleOperation('-')} />
        </Row>

        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')} />
          <Button label="5" onClick={() => handleAddNumber('5')} />
          <Button label="6" onClick={() => handleAddNumber('6')} />
          <Button label="+" onClick={() => handleOperation('+')} />
        </Row>

        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')} />
          <Button label="2" onClick={() => handleAddNumber('2')} />
          <Button label="3" onClick={() => handleAddNumber('3')} />
          <Button label="=" onClick={handleEquals} />
        </Row>

        <Row>
          <Button label="0" onClick={() => handleAddNumber('0')} />
          <Button label="." onClick={handleAddDot} />
        </Row>

        <div style={{ marginTop: '20px', width: '100%' }}>
          <h3>Histórico</h3>
          {history.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </div>
      </Content>
    </Container>
  );
};

export default App;
