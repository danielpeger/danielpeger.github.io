import React from "react"
import styled from "styled-components"
import UpArrow1 from "../../static/kinjanav/upArrow1.svg"
import UpArrow2 from "../../static/kinjanav/upArrow2.svg"

const Wrapper = styled.figure`
  display: flex;
  align-items: center;
  line-height: var(--xl);
  font-size: var(--m);
`

const DataPoint = styled.div`
  display: flex;
  align-items: center;
  margin-right: var(--xxl);
`

const Change = styled.div`
  font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);
  font-size: var(--xxl);
  line-height: var(--3xl);
`

const Description = styled.div`
  margin-left: var(--xxs);
`

export default function OutcomeChart() {
  return (
    <Wrapper>
      <DataPoint>
        <UpArrow1 />
        <Description>
          <Change>1.6%</Change>
          <div>Average session length</div>
        </Description>
      </DataPoint>
      <DataPoint>
        <UpArrow2 />
        <Description>
          <Change>2.2%</Change>
          <div>Pageviews per session</div>
        </Description>
      </DataPoint>
    </Wrapper>
  )
}
