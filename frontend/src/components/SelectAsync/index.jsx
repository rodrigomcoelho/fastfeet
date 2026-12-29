/* eslint-disable react/jsx-props-no-spreading */
import React, { useRef, useEffect } from 'react';
import { useField } from '@unform/core';
import PropTypes from 'prop-types';

import { Select, Container } from './styles';

export default function AsyncSelectInput({
  name,
  label = '',
  loadOptions,
  ...rest
}) {
  const selectRef = useRef(null);
  const { fieldName, defaultValue, registerField, error } = useField(name);

  useEffect(() => {
    registerField({
      name: fieldName,
      ref: selectRef.current,
      getValue: ref => {
        const selected = ref.getValue().map(option => option.value);
        if (rest.isMulti) return selected;
        return selected.length ? selected[0] : '';
      },
      clearValue(ref) {
        ref.clearValue();
      },
      setValue(ref, value) {
        ref.setValue(value, 'select-option');
      },
    });
  }, [fieldName, registerField, rest.isMulti]);

  return (
    <Container>
      {label && <label htmlFor={fieldName}>{label}</label>}
      <Select
        cacheOptions
        defaultValue={defaultValue}
        ref={selectRef}
        classNamePrefix="react-select"
        loadOptions={loadOptions}
        defaultOptions
        {...rest}
      />
      {error && <span>{error}</span>}
    </Container>
  );
}

AsyncSelectInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  loadOptions: PropTypes.func.isRequired,
};
