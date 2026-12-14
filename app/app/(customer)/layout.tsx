import type { ReactNode } from 'react';
import CustomerLayout from '../CustomerLayout';

export default function CustomerGroupLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <CustomerLayout>{children}</CustomerLayout>;
}
