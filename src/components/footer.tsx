"use client";

import config from "@/app/config/config";
import styled from "styled-components";

const StyledFooter = styled.footer`
  align-items: center;
  display: flex;
  flex-direction: row;
  font-size: 0.7rem;
  font-weight: 500;
  gap: 2rem;
  justify-content: center;
  letter-spacing: 0.05rem;
  margin-block: 2rem;
  width: 100%;
`;

const FooterLink = styled.a`
  color: inherit;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export default function Footer() {
  return (
    <StyledFooter>
      <FooterLink
        href={config.publicPollsBaseUrl || "https://polls.marvelcord.com"}
        target="_blank"
        rel="noreferrer"
      >
        Polls
      </FooterLink>
      <FooterLink
        href="https://privacy.marvelcord.com"
        target="_blank"
        rel="noreferrer"
      >
        Privacy
      </FooterLink>
      &copy; {new Date().getFullYear()} Marvel Discord. All rights reserved.
    </StyledFooter>
  );
}
