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
        <div className="flex justify-center">
          <button type='button' onClick={toggleVisibility}>{buttonLabel}</button>
        </div>
      ) : (
        <div className="space-y-2">
          {children}
          <button type='button' className="btn-destructive ml-auto flex" onClick={toggleVisibility}>Cancel &times;</button>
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