import styled, { createGlobalStyle } from "styled-components"
import media, { breakpoints } from "../utils/media"
import Konsole from "../../static/Konsole0.4GX.ttf"

const scale = 1.2

export const Root = styled.main`
	--black: #000;
	--lightgray: #ccc;
	--gray: #7d7d7d;
	--white: #fff;
	--highlight: #F7DF63;

	${media.xSmallOnly`--m: 21px;`}
	${media.smallOnly`--m: 22px;`}
	${media.mediumOnly`--m: 23px;`}
	${media.largeOnly`--m: 24px;`}
	${media.xLargeOnly`--m: 25px;`}
	--xxxs: calc(var(--m) / ${Math.pow(scale, 4)});
	--xxs: calc(var(--m) / ${Math.pow(scale, 3)});
	--xs: calc(var(--m) / ${Math.pow(scale, 2)});
	--s: calc(var(--m) / ${scale});
	--l: calc(var(--m) * ${scale});
	--xl: calc(var(--m) * ${Math.pow(scale, 2)});
	--xxl: calc(var(--m) * ${Math.pow(scale, 3)});
	--xxxl: calc(var(--m) * ${Math.pow(scale, 4)});
	--xxxxl: calc(var(--m) * ${Math.pow(scale, 5)});
`

const GlobalStyle = createGlobalStyle`
	@font-face {
		font-family: Konsole;
		src: url(${Konsole}) format("truetype-variations");
	}
	
  body {
		margin: 0;
		padding: 0;
		font-family: Konsole;
		font-variation-settings: "wght" 500, "wdth" 60;
		background-color: #FFF;
		color: #000;
	}

	strong, h2 {
		font-variation-settings: "wght" 700, "wdth" 60;
	}
	
	::selection {
		background: #FFE04D;
	}

	h1, h2, h3, h4, p, ul {
		margin: 0 0 var(--s) 0;
		grid-column: 1 / -1;
	}

	h1 {
		line-height: var(--xxl);
		font-size: var(--l);
		${media.smallDown`
			line-height: var(--xl);
			font-size: var(--m);
		`}
	}

	p,
	ul,
	h2 {
		line-height: var(--xl);
		font-size: var(--m);
	}

	h3, small {
		line-height: var(--m);
		font-size: var(--xs);
		font-variation-settings: "wght" 500, "wdth" 50;
	}

	h3 {
		text-transform: uppercase;
		letter-spacing: 0.25;
	}

	ul, ol {
		padding-left: calc(24px + var(--xxs));
	}

	li:not(:last-child) {
		margin-bottom: var(--xxxs);
	}

	p, li {
		&:last-child {
			margin-bottom: 0;
		}
	}

  a {
    color: var(--black);

    &:focus {
      outline-color: var(--black);
			outline-style: dashed;
			outline-width: 3px;
    }
		&:visited,
    &:hover {
      color: var(--gray);
      outline-color: var(--gray);
    }
    &:active {
      color: var(--lightgray);
      outline-color: var(--lightgray);
			outline: none;
    }
  }
`

export default GlobalStyle
