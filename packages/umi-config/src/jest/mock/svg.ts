import React from 'react';

const SvgMock = ({ ...props }) =>
  React.createElement('svg', {
    ...props,
    dangerouslySetInnerHTML: { __html: '<div></div>' }
  });

module.exports = SvgMock;
