/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-props-no-spreading */
import React, { useRef, useEffect } from 'react';
import { useField } from '@unform/core';

import { Container } from './styles';

// shortcut: CEP only, cursor jumps to the end on mid-string edits; use a mask lib if another format appears
const formatCep = value =>
  value
    .replace(/\D/g, '')
    .slice(0, 8)
    .replace(/^(\d{5})(\d)/, '$1-$2');

const InputMask = ({ name, label, ...rest }) => {
  const inputRef = useRef(null);
  const { fieldName, registerField, defaultValue, error } = useField(name);
  useEffect(() => {
    registerField({
      name: fieldName,
      ref: inputRef.current,
      path: 'value',
      setValue(ref, value) {
        if (value) ref.value = formatCep(value);
      },
      clearValue(ref) {
        ref.value = '';
      },
    });
  }, [fieldName, registerField]);
  return (
    <Container>
      {label && <label htmlFor={fieldName}>{label}</label>}
      <input
        ref={inputRef}
        id={fieldName}
        defaultValue={defaultValue}
        {...rest}
        onChange={e => {
          e.target.value = formatCep(e.target.value);
        }}
      />
      {error && <span>{error}</span>}
    </Container>
  );
};

export default InputMask;
