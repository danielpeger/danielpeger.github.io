import React from "react"
import styled from "styled-components"
import UpArrow1 from "../../static/kinjanav/upArrow1.svg"
import UpArrow2 from "../../static/kinjanav/upArrow2.svg"

const StyledUpArrow1 = styled(UpArrow1)`
  height: var(--3xl);
`

const StyledUpArrow2 = styled(UpArrow2)`
  height: var(--3xl);
`

const Wrapper = styled.figure`
  display: flex;
  align-items: center;
  line-height: var(--xl);
  font-size: var(--m);
`

const Change = styled.div`
  font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);
  font-size: var(--4xl);
  line-height: var(--4xl);
  color: var(--green);
`

export default function OutcomeChart() {
  return (
    <Wrapper>
      <div css="margin-right: var(--4xl);">
        <Change>
          <StyledUpArrow1 /> 1.6%
        </Change>
        <div css="color: var(--gray)">Average session length</div>
      </div>
      <div>
        <Change>
          <StyledUpArrow2 /> 2.2%
        </Change>
        <div css="color: var(--gray)">Page views per session</div>
      </div>
    </Wrapper>
  )
}

export function OutcomeChartSuccessRate() {
  return (
    <Wrapper>
      <div>
        <Change>
          <StyledUpArrow2 /> 57.3%
        </Change>
        <div css="color: var(--gray)">Task success rate</div>
      </div>
    </Wrapper>
  )
}
