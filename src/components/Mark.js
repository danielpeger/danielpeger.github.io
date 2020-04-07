import React from "react"
import styled from "styled-components"

const MarkElement = styled.mark`
  background: url(${props => props.background});
  background-repeat: no-repeat;
  background-size: 100%;
  background-position: center;
  color: var(--black);
`

export default function Mark({ background, children }) {
  return <MarkElement background={background}>{children}</MarkElement>
}
