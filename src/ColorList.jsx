import { useRef } from 'react';

function ColorList() {
  const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Orange', 'Pink', 'Brown', 'Gray', 'Black'];
  const refs = useRef([]);

  return (
    <div className="color-list">
      <h3>Color List</h3>
      <ul>
        {colors.map((color, index) => (
          <li key={index} ref={(el) => refs.current[index] = el}>
            {color}
            <button onClick={() => refs.current[index].style.fontWeight = 'bold'}>
              Highlight
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ColorList;