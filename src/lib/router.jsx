'use client';
// Small bridge so the components written for react-router run unchanged on Next.js.
import NextLink from 'next/link';
import { usePathname, useRouter, useParams as useNextParams } from 'next/navigation';

export function Link({ to, href, children, ...p }) {
  return <NextLink href={to || href} {...p}>{children}</NextLink>;
}
export function useNavigate() {
  const r = useRouter();
  return (path) => r.push(path);
}
export function useLocation() {
  const p = usePathname() || '/';
  return { pathname: p.endsWith('/') ? p : p + '/' };
}
export const useParams = useNextParams;
