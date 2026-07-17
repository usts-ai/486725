import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('framer-motion', () => {
  const React = require('react');
  const passthrough = ({ children, ...props }: { children?: React.ReactNode }) => {
    const safe: Record<string, unknown> = {};
    Object.keys(props).forEach((k) => {
      if (['className', 'id', 'style', 'onClick', 'type', 'href', 'src', 'alt'].includes(k) || k.startsWith('aria-')) {
        safe[k] = (props as Record<string, unknown>)[k];
      }
    });
    return React.createElement('div', safe, children);
  };
  return {
    motion: {
      div: passthrough,
      header: ({ children, ...props }: { children?: React.ReactNode }) =>
        React.createElement('header', props, children),
      p: passthrough,
      h1: passthrough,
      span: passthrough,
      button: ({ children, ...props }: { children?: React.ReactNode }) =>
        React.createElement('button', props, children),
      article: passthrough,
      li: passthrough,
      img: (props: Record<string, unknown>) => React.createElement('img', props),
    },
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => children,
    useScroll: () => ({ scrollY: { get: () => 0, on: () => () => {}, onChange: () => () => {} } }),
    useTransform: () => 0,
    useInView: () => true,
  };
});

import App from './App';

test('affiche le nom de la boulangerie', () => {
  render(<App />);
  expect(screen.getAllByText(/Maison Dorée/i).length).toBeGreaterThan(0);
});
