import { useState } from "react";
import {
  FaDiceOne,
  FaDiceTwo,
  FaDiceThree,
  FaDiceFour,
  FaDiceFive,
  FaDiceSix,
} from "react-icons/fa";
import './DiceRolling.css';

const sides = [
  <FaDiceOne />,
  <FaDiceTwo />,
  <FaDiceThree />,
  <FaDiceFour/>,
  <FaDiceFive/>,
  <FaDiceSix  />,
];

const DiceRolling = () => {
  const [die1, setDie1] = useState(0);
  const [die2, setDie2] = useState(0);
  const [isRolling, setIsRolling] = useState(false);

  const roll = () => {
    setIsRolling(true);
    setTimeout(() => {
      setIsRolling(false);
      setDie1(Math.floor(Math.random() * sides.length));
      setDie2(Math.floor(Math.random() * sides.length));
    }, 1000);
  };

  const dieClassName = `die ${isRolling ? 'die-shaking' : ''}`;

  return (
    <div className='dice-container'>
      <h2>Dice Rolling</h2>
      <div className="dice">
        <div className={dieClassName}>{sides[die1]}</div>
        <div className={dieClassName}>{sides[die2]}</div>
      </div>
      <button disabled={isRolling} onClick={roll}>
        {isRolling ? 'Rolling...' : 'Roll Dice!'}
      </button>
    </div>
  );
};

export default DiceRolling;
