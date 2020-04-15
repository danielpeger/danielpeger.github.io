import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Header from "../components/Header"
import Intro from "../components/Intro"
import Projects from "../components/Projects"
import About from "../components/About"

export default function FrontPage() {
  return (
    <Root>
      <SEO />
      <GlobalStyle />
      <Header noMarginBottom />
      <Intro />
      <Projects />
      <About />
    </Root>
  )
}
