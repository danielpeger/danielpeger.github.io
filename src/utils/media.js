import { css } from "styled-components"

const small = 600 //mobile
const medium = 800 //tablet
const large = 1000 //tablet
const xlarge = 1300 //laptop
const xxlarge = 1800 //desktop

export const breakpoints = {
  xSmallMax: small - 1,
  smallMin: small,
  smallMax: medium - 1,
  mediumMin: medium,
  mediumMax: large - 1,
  largeMin: large,
  largeMax: xlarge - 1,
  xlargeMin: xlarge,
  xlargeMax: xxlarge - 1,
  xxlargeMin: xxlarge,
}

export default {
  xSmallOnly: (...args) => css`
    @media only screen and (max-width: ${breakpoints.xSmallMax}px) {
      ${css(...args)}
    }
  `,
  smallOnly: (...args) => css`
    @media only screen and (min-width: ${breakpoints.smallMin}px) and (max-width: ${breakpoints.smallMax}px) {
      ${css(...args)}
    }
  `,
  smallDown: (...args) => css`
    @media only screen and (max-width: ${breakpoints.smallMax}px) {
      ${css(...args)}
    }
  `,
  smallUp: (...args) => css`
    @media only screen and (min-width: ${breakpoints.smallMin}px) {
      ${css(...args)}
    }
  `,
  mediumOnly: (...args) => css`
    @media only screen and (min-width: ${breakpoints.mediumMin}px) and (max-width: ${breakpoints.mediumMax}px) {
      ${css(...args)}
    }
  `,
  mediumDown: (...args) => css`
    @media only screen and (max-width: ${breakpoints.mediumMax}px) {
      ${css(...args)}
    }
  `,
  mediumUp: (...args) => css`
    @media only screen and (min-width: ${breakpoints.mediumMin}px) {
      ${css(...args)}
    }
  `,
  largeOnly: (...args) => css`
    @media only screen and (min-width: ${breakpoints.largeMin}px) and (max-width: ${breakpoints.largeMax}px) {
      ${css(...args)}
    }
  `,
  largeDown: (...args) => css`
    @media only screen and (max-width: ${breakpoints.largeMax}px) {
      ${css(...args)}
    }
  `,
  largeUp: (...args) => css`
    @media only screen and (min-width: ${breakpoints.largeMin}px) {
      ${css(...args)}
    }
  `,
  xlargeOnly: (...args) => css`
    @media only screen and (min-width: ${breakpoints.xlargeMin}px) and (max-width: ${breakpoints.xlargeMax}px) {
      ${css(...args)}
    }
  `,
  xlargeDown: (...args) => css`
    @media only screen and (max-width: ${breakpoints.xlargeMax}px) {
      ${css(...args)}
    }
  `,
  xlargeUp: (...args) => css`
    @media only screen and (min-width: ${breakpoints.xlargeMin}px) {
      ${css(...args)}
    }
  `,
  xxlargeOnly: (...args) => css`
    @media only screen and (min-width: ${breakpoints.xxlargeMin}px) {
      ${css(...args)}
    }
  `,
}
