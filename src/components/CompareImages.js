import React from "react"
import styled from "styled-components"
import ReactCompareImage from "react-compare-image"
import { useAsset } from "../utils/projectCommon"

const StyledReactCompareImage = styled.div`
  > div {
    cursor: col-resize;
    user-select: none;
    touch-action: pan-x;

    div div {
      box-shadow: none !important;
    }
  }
`

export default function CompareImages({ leftSrc, rightSrc }) {
  return (
    <StyledReactCompareImage>
      <ReactCompareImage
        leftImage={useAsset(leftSrc, true)}
        rightImage={useAsset(rightSrc, true)}
        hover={true}
        handle={<React.Fragment />}
        sliderLineWidth={4}
        sliderLineColor="var(--highlight)"
      />
    </StyledReactCompareImage>
  )
}
