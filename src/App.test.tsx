import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('framer-motion', () => {
  const React = require('react');
  const omitMotionProps = (o: Record<string, unknown>) => {
    const skip = new Set([
      'initial',
      'animate',
      'exit',
      'transition',
      'whileHover',
      'whileTap',
      'whileInView',
      'viewport',
      'layout',
      'layoutId',
      'onAnimationStart',
      'onAnimationComplete',
      'onUpdate',
    ]);
    return Object.fromEntries(Object.entries(o).filter(([k]) => !skip.has(k)));
  };
  const cache: Record<string, React.ForwardRefExoticComponent<any>> = {};
  const mk = (tag: string) => {
    if (!cache[tag]) {
      cache[tag] = React.forwardRef((props: Record<string, unknown>, ref: unknown) => {
        const { children, ...rest } = props;
        return React.createElement(tag, { ...omitMotionProps(rest), ref }, children);
      });
    }
    return cache[tag];
  };
  return {
    motion: new Proxy({} as Record<string, React.ComponentType<any>>, {
      get: (_: unknown, tag: string) => mk(tag),
    }),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => '0%',
  };
});

test('affiche le tableau de bord formation', () => {
  render(<App />);
  expect(screen.getAllByText(/Canis Formation/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('banner')).toBeInTheDocument();
});
