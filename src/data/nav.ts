export const nav = [
  { href: "/", label: "Overview" },
  { href: "/platform", label: "Platform" },
  { href: "/customers", label: "Customers" },
  { href: "/company", label: "Company" },
] as const;

export function isCurrent(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  return path === href;
}
