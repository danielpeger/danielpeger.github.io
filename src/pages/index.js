import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Intro from "../components/Intro"
import Projects from "../components/Projects"
import About from "../components/About"

export default function Index() {
  return (
    <Root>
      <SEO />
      <GlobalStyle />
      <Intro />
      <Projects />
      <About />
    </Root>
  )
}
