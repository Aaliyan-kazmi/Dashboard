import { useState } from "react";

const useToggle = (defultValue) => {
  const [value, setValue] = useState(defultValue);

  function toggle(nextValue) {
    if (typeof nextValue !== "boolean") {
      setValue(!value);
    } else {
      setValue(nextValue);
    }
  }

  return [value, toggle];
};

export default useToggle;
