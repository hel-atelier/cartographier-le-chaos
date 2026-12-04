import * as runtime from 'react/jsx-runtime';
import type { ComponentType, ElementType } from 'react';

type MDXModule = {
  default: ComponentType<{ components?: Record<string, ElementType> }>;
};

export function MDXContent({ code, components }: { code: string; components?: Record<string, ElementType> }) {
  const { default: Content } = new Function(code)({ ...runtime }) as MDXModule;
  return <Content components={components} />;
}
