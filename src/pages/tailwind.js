import React from "react"
import styled from "styled-components"
import { Link } from "gatsby"
import Section from "../components/Section"
import GlobalStyle, { Root } from "../components/GlobalStyle"

const Letter = styled(Section)`
  margin-top: var(--xl);
`

export default function FourOFour() {
  return (
    <Root>
      <GlobalStyle />
      <Letter>
        <main>
          <p>Hi,</p>
          <p>
            I’m probably wasting my time applying, but couldn’t resist. I’ll be
            brief. I don’t have the javascript experience you’re looking for,
            but I was amazed by the honesty and friendliness of this job
            posting. It’s kinda already enough for me to deduce that I’d fit in,
            and grow into the technical requirements. I learn pretty quickly. I
            also love the direction I think Tailwind will take the web.
          </p>
          <p>
            Just in case, here’s my portfolio:{" "}
            <Link to="/">https://danielpeger.github.io/</Link>
          </p>
          <p>
            Keep on being great, <br />
            Dani
          </p>
        </main>
      </Letter>
    </Root>
  )
}
