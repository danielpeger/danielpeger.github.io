import React, { useState, useRef, useEffect } from "react"
import styled from "styled-components"
import SEO from "../../../components/SEO";
import GlobalStyle, { Root } from "../../../components/GlobalStyle"
import PasswordField from "../../../../static/passwordField.svg"
import { setSessionPassword } from "@mkitio/gatsby-theme-password-protect/src/utils/utils"

const Center = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

const Overlay = styled.div`
  position: relative;
  width: calc(4 * var(--6xl));
  height: var(--5xl);
`

const FieldShape = styled(PasswordField)`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 1;
  pointer-events: none;

  path {
    paint-order: stroke;
    stroke: ${props => (props.focused ? "var(--highlight)" : "none")};
    stroke-width: 5px;
    stroke-location: outside;
  }
`

const Input = styled.input`
  position: absolute;
  position: absolute;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  top: 0;
  left: 0;
  line-height: var(--xl);
  font-size: var(--m);
  margin: 0;
  padding: var(--s);
  border: none;

  &:focus {
    outline: none;
  }
`

export default function PasswordPage() {
  const [password, setPassword] = useState("")
  const [focused, setFocused] = useState(true)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.addEventListener("change", function(event) {
      setPassword(event.target.value)
    })
    inputRef.current.addEventListener("focus", function() {
      setFocused(true)
    })
    inputRef.current.addEventListener("blur", function() {
      setFocused(false)
    })

    return function cleanup() {
      inputRef.current.removeEventListener("focus", function() {
        setFocused(true)
      })
      inputRef.current.removeEventListener("blur", function() {
        setFocused(false)
      })
      inputRef.current.removeEventListener("change", function(event) {
        setPassword(event.target.value)
      })
    }
  }, [inputRef, setFocused, setPassword])

  const onSubmit = event => {
    event.preventDefault()
    setSessionPassword(password)
    window.location.reload() // eslint-disable-line
    window.scrollTo(0, 0);
  }

  return (
    <Root>
      <SEO />
      <GlobalStyle />
      <Center>
        <form onSubmit={onSubmit}>
          <p>Bip bup, password please</p>
          <Overlay>
            <FieldShape focused={focused ? 1 : 0}></FieldShape>
            <Input type="password" name="password" ref={inputRef} autoFocus />
          </Overlay>
        </form>
      </Center>
    </Root>
  )
}
