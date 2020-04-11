import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import Section from "../components/Section"
import Mark from "../components/Mark"

const IntroContainer = styled(Section)`
  box-sizing: border-box;

  ${media.xSmallOnly`
    place-items: end;
    height: 66vh;
  `}

  ${media.smallOnly`
    height: calc(85vh - (2 * (var(--xl) + var(--xl) + var(--xl))));
  `}

  ${media.smallDown`
    padding: var(--7xl) 0;
  `}

  ${media.smallUp`
    place-items: center;
    height: calc(100vh - (2 * (var(--3xl) + var(--3xl) + var(--l))));
    padding: var(--10xl) 0;
  `}
`

const Text = styled.div`
  width: 100%;

  ${media.xSmallOnly`
    line-height: var(--3xl);
    font-size: var(--xl);
  `}
  ${media.smallUp`
    font-size: var(--xxl);
    line-height: var(--4xl);
  `}
`

export default function Intro({ children }) {
  return (
    <IntroContainer>
      <main>
        {children ? (
          children
        ) : (
          <Text>
            <strong>Hello friend!</strong> I'm Dani, a{" "}
            <Mark background={"/highlight/intro.svg"}>
              product designer and developer
            </Mark>{" "}
            from Budapest, currently working on{" "}
            <a href="https://kinja.com/">kinja</a>, previously{" "}
            <a href="https://index.hu/">index.hu</a> and{" "}
            <a href="https://battlejungle.com/">battlejungle</a>.
          </Text>
        )}
      </main>
    </IntroContainer>
  )
}
