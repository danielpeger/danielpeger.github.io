import React from "react"
import styled from "styled-components"
import media from "../utils/media"

const ChartTitle = styled.h5`
  font-size: var(--s);
  line-height: var(--l);
  font-variation-settings: "wght" var(--bold), "wdth" var(--wide);

  ${media.xSmallOnly`
    margin-bottom: 2px;
  `}
  ${media.smallUp`
    margin-bottom: 0;
  `}
`

const ChartNote = styled.span`
  color: var(--midgray);
  font-size: var(--xxs);
  line-height: var(--s);
`

const ChartHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-align-items: center;
  margin-bottom: var(--xxs);

  ${media.xSmallOnly`
    flex-direction: column;
  `}
`

const ForkCenter = styled.div`
  grid-row: span 2;
  display: flex;
  align-items: center;

  &::after {
    content: "";
    height: 0;
    width: 100%;
    border-top: 1px solid var(--black);
  }
`

const ForkTop = styled.div`
  display: flex;
  align-self: flex-end;
  align-items: flex-end;

  &::after {
    content: "";
    height: calc(var(--xxl) / 2);
    width: 100%;
    border-top: 1px solid var(--black);
    border-left: 1px solid var(--black);
  }
`

const ForkBottom = styled.div`
  display: flex;
  align-self: flex-start;
  align-items: flex-start;

  &::after {
    content: "";
    height: calc(var(--xxl) / 2);
    width: 100%;
    border-bottom: 1px solid var(--black);
    border-left: 1px solid var(--black);
  }
`

const ClickDataGrid = styled.div`
  display: grid;
  grid-template-rows: var(--xxl) var(--xxl) var(--3xs) var(--xxl) var(--xxl);
  align-items: center;
  margin-bottom: var(--s);

  ${media.xSmallOnly`
    grid-template-columns: max-content var(--4xs) var(--4xs) max-content auto max-content;
    font-size: var(--xxs);
    line-height: var(--s);
  `}
  ${media.smallUp`
    grid-template-columns: max-content var(--xxs) var(--xxs) max-content auto max-content;
    font-size: var(--xs);
    line-height: var(--m);
  `}
`

const Bar = styled.div`
  width: 100%;
  height: var(--l);
  position: relative;
  background: var(--whitesmoke);

  &::after {
    content: "";
    display: block;
    width: ${props => props.value / 10}%;
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    background: var(--highlight);
  }
`
const Category = styled.div`
  grid-row: span 2;
  display: flex;
  align-items: center;
  padding-right: var(--4xs);
`
const SubCategory = styled.div`
  padding: 0 var(--3xs) 0 var(--4xs);
`

const Value = styled.div`
  padding-left: var(--3xs);
`

export default function ClickData() {
  return (
    <figure>
      <ChartHeader>
        <ChartTitle>Navigation click-through rates</ChartTitle>
        <ChartNote>based on Google Analytics click events</ChartNote>
      </ChartHeader>
      <ClickDataGrid>
        <Category>Homepages</Category>
        <ForkCenter />
        <ForkTop />
        <SubCategory>Network nav</SubCategory>
        <Bar value="445" />
        <Value>4.45%</Value>
        <ForkBottom />
        <SubCategory>Section nav</SubCategory>
        <Bar value="185" />
        <Value>1.85%</Value>
        <div css="grid-column: span 6;"></div>
        <Category>Article pages</Category>
        <ForkCenter />
        <ForkTop />
        <SubCategory>Network nav</SubCategory>
        <Bar value="118" />
        <Value>1.18%</Value>
        <ForkBottom />
        <SubCategory>Section nav</SubCategory>
        <Bar value="101" />
        <Value>1.01%</Value>
      </ClickDataGrid>
    </figure>
  )
}
