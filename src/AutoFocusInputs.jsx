import React, { useRef } from 'react';

function AutoFocusInputs() {
  const input1Ref = useRef();
  const input2Ref = useRef();
  const input3Ref = useRef();

  const handleChange1 = (e) => {
    if (e.target.value.length === 4) {
      input2Ref.current.focus();
    }
  };

  const handleChange2 = (e) => {
    if (e.target.value.length === 4) {
      input3Ref.current.focus();
    }
  };

  return (
    <div>
      <input
        ref={input1Ref}
        type="text"
        onChange={handleChange1}
        placeholder="First input"
        maxLength={4}
      />
      <input
        ref={input2Ref}
        type="text"
        onChange={handleChange2}
        placeholder="Second input"
        maxLength={4}
      />
      <input
        ref={input3Ref}
        type="text"
        placeholder="Third input"
        maxLength={4}
      />
    </div>
  );
}

export default AutoFocusInputs;