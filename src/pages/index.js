import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import styled from "styled-components"
import Section from "../components/Section"
import Header from "../components/Header"
import Intro from "../components/Intro"
import Projects from "../components/Projects"
import About from "../components/About"

const Man = styled.img`
  height: 850px;
  position: absolute;
  top: 150px;
  right: 260px;
`

export default function FrontPage() {
  return (
    <Root>
      <SEO />
      <GlobalStyle />
      <Header />
      <Intro />
      <Projects />
      <About />
    </Root>
  )
}
