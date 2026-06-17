
import { useState } from 'react';
import './inputSection.css';

function InputSection() {
    const [inputValue, setInputValue] = useState('');
    const [selectedValue, setSelectedValue] = useState('')
    const [result, setResult] = useState('')
    console.log(result)
    const numberArray = inputValue
        .split(',')
        .map((num) => num.trim())
        .filter((num) => num !== '');

    const handleFind = () => {
        const isMatch = numberArray.includes(selectedValue)

        if (isMatch) {
            setResult(selectedValue)

        }
    }
    return (
        <>
            <div className='flexContainer' onClick={handleFind} >
                <div className='inputSection'>
                    <input type="text"
                        placeholder="e.g., 10, 20, 30, 40"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)} name='number' id='number' placeholder='Add comma seprated number' className='input' />
                    <input type='number' name='number' id='number' placeholder='Number' className='input smallInput' value={selectedValue}
                        onChange={(e) => setSelectedValue(e.target.value)} />
                    <button disabled={!selectedValue} onClick={handleFind}>
                        Find
                    </button>
                </div>
                {numberArray &&
                    <ul className='list' style={{ listStyleType: 'none', paddingLeft: '20px' }}>
                        {numberArray.map((number, index) => {
                            const isMatched = Number(number) === Number(result);

                            return <li key={index} className={isMatched ? 'selected' : ''} style={{ fontSize: '18px', margin: '5px 0' }}>
                                {number}
                            </li>
                        })}
                    </ul>
                }

            </div>
        </>
    );
}

export default InputSection;
