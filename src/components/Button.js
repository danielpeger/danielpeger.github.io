import React from "react"
import styled from "styled-components"

const ButtonElement = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-variation-settings: "wght" var(--bold), "wdth" var(--narrow);
  line-height: var(--m);
  font-size: var(--xs);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: calc(var(--3xs) * 1.15) var(--xs) var(--3xs) var(--xs);
  cursor: pointer;
  background: url("/highlight/button.svg");
  background-repeat: no-repeat;
  background-size: 100%;
  background-position: center;
  color: var(--black);

  &:hover {
    color: var(--black);
    filter: brightness(103%);

    svg {
      fill: var(--black);
    }
  }

  &:active {
    color: var(--black);
    filter: brightness(106%);

    svg {
      fill: var(--black);
    }
  }
`

const Button = ({ className, children, ...rest }) => {
  return (
    <ButtonElement className={className} {...rest}>
      {children}
    </ButtonElement>
  )
}

export default Button
