"use client";

import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styled, { css } from "styled-components";

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: "Home", href: "/dashboard", icon: HomeIcon },
  {
    name: "Invoices",
    href: "/dashboard/invoices",
    icon: DocumentDuplicateIcon,
  },
  { name: "Customers", href: "/dashboard/customers", icon: UserGroupIcon },
];

const NavLink = styled(Link)<{ $active?: boolean }>`
  display: flex;
  height: 48px;
  flex-grow: 1;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: 0.375rem;
  background-color: #f9fafb;
  padding: 0.75rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: inherit;
  text-decoration: none;

  &:hover {
    background-color: #e0f2fe;
    color: #2563eb;
  }

  @media (min-width: 768px) {
    flex-grow: 0;
    justify-content: flex-start;
    padding: 0.5rem;
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }

  ${(props) =>
    props.$active &&
    css`
      background-color: #e0f2fe;
      color: #2563eb;
    `}
`;

export default function NavLinks() {
  const pathName = usePathname();

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <NavLink
            key={link.name}
            href={link.href}
            $active={pathName === link.href}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </NavLink>
        );
      })}
    </>
  );
}
