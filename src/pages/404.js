import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import { Link } from "gatsby"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import ArrowLeft from "../../static/icon/arrowLeft.svg"
import { IntroContainer } from "../components/Intro"

const Paragraph = styled.p`
  ${media.smallDown`
    grid-column: 1 / -1;
  `}

  ${media.mediumUp`
    grid-column: 2 / -2;
  `}
`;

export default function FourOFour() {
  return (
    <Root>
      <SEO />
      <GlobalStyle />
      <IntroContainer>
        <Paragraph>
          <strong>Oops, there's nothing at this URL</strong>
          <br />
          Check the address bar, it might be a typo. If not, the page you're
          looking for has been removed or relocated.
          <br />
          <br />
          <Link to="/">
            <ArrowLeft css="margin-right: var(--3xs);" />
            Go back home
          </Link>
        </Paragraph>
      </IntroContainer>
    </Root>
  )
}
