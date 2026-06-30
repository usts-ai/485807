import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('framer-motion', () => {
  const filterMotionProps = (props: Record<string, unknown>) => {
    const filtered: Record<string, unknown> = {};
    Object.keys(props).forEach((key) => {
      if (
        !key.startsWith('initial') &&
        !key.startsWith('animate') &&
        !key.startsWith('exit') &&
        !key.startsWith('while') &&
        !key.startsWith('transition') &&
        !key.startsWith('viewport') &&
        key !== 'layout'
      ) {
        filtered[key] = props[key];
      }
    });
    return filtered;
  };

  const motionProxy = new Proxy(
    {},
    {
      get: (_target, prop: string) => {
        const Tag = prop as keyof JSX.IntrinsicElements;
        return ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
          const Component = Tag as React.ElementType;
          return <Component {...filterMotionProps(props)}>{children}</Component>;
        };
      },
    }
  );

  return {
    motion: motionProxy,
    AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => ({ get: () => 0 }),
  };
});

import App from './App';

test('affiche le titre Nocturne', () => {
  render(<App />);
  const titleElement = screen.getAllByText(/Nocturne/i);
  expect(titleElement.length).toBeGreaterThan(0);
});
