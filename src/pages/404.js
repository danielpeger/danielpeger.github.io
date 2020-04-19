import React from "react"
import { Link } from "gatsby"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Header from "../components/Header"
import Intro from "../components/Intro"
import ArrowLeft from "../../static/icon/arrowLeft.svg"

export default function FourOFour() {
  return (
    <Root>
      <SEO />
      <GlobalStyle />
      <Header noMarginBottom />
      <Intro>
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
      </Intro>
    </Root>
  )
}
