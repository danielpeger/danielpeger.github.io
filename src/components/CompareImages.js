import React from "react"
import styled, { css } from "styled-components"
import ReactCompareImage from "react-compare-image"
import { useAsset } from "../utils/projectCommon"

const StyledReactCompareImage = styled.div`
  ${props =>
    props.mask &&
    css`
      mask-image: url(${`/imagemasks/${props.mask}.png`});
      mask-size: 100% 100%;
    `}

  > div {
    cursor: col-resize;
    user-select: none;
    touch-action: pan-x;

    div div {
      box-shadow: none !important;
    }
  }
`

export default function CompareImages({ leftSrc, rightSrc, mask }) {
  return (
    <StyledReactCompareImage mask={mask}>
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
