import {useImperativeHandle, useState} from "react";
import PropTypes from "prop-types";

const Toggleable = ({children, buttonLabel, refs}) => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  useImperativeHandle(refs, () => {
    return {toggleVisibility}
  })

  return (
    <div>
      {!visible ? (
        <div>
          <button type='button' onClick={toggleVisibility}>{buttonLabel}</button>
        </div>
      ) : (
        <div>
          {children}
          <button type='button' onClick={toggleVisibility}>cancel &times;</button>
        </div>
      )}
    </div>
  );
};

Toggleable.propTypes = {
  buttonLabel: PropTypes.string.isRequired,
}
Toggleable.displayName = "Toggleable";

export default Toggleable;