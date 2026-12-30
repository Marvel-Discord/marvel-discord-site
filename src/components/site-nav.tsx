"use client";

import { usePathname } from "next/navigation";
import styled from "styled-components";

export interface SiteNavProps {
  pollsBaseUrl?: string;
}

const Nav = styled.nav`
  align-items: center;
  background: transparent;
  display: flex;
  font-size: 0.875rem;
  gap: 0.5rem;
  justify-content: center;
  line-height: 1.2;
`;

const NavLink = styled.a<{ $current?: boolean }>`
  color: inherit;
  opacity: ${({ $current }) => ($current ? 0.95 : 0.65)};
  text-decoration: none;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }

  ${({ $current }) =>
    $current &&
    `
    font-weight: 600;
  `}
`;

const Separator = styled.span`
  opacity: 0.35;
  user-select: none;
`;

const normalizePath = (pathname: string | null) => {
  const normalized = pathname?.replace(/\/+$/, "");
  return normalized || "/";
};

export default function SiteNav({ pollsBaseUrl }: SiteNavProps) {
  const pathname = normalizePath(usePathname());
  const isHome = pathname === "/";
  const isGallery = pathname === "/gallery" || pathname.startsWith("/gallery/");

  return (
    <Nav aria-label="Site links">
      <NavLink
        href="/"
        aria-current={isHome ? "page" : undefined}
        $current={isHome}
      >
        Home
      </NavLink>
      <Separator aria-hidden="true">|</Separator>
      <NavLink
        href="/gallery"
        aria-current={isGallery ? "page" : undefined}
        $current={isGallery}
      >
        Gallery
      </NavLink>
      {pollsBaseUrl && (
        <>
          <Separator aria-hidden="true">|</Separator>
          <NavLink href={pollsBaseUrl}>Polls</NavLink>
        </>
      )}
    </Nav>
  );
}
