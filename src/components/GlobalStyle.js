import styled, { createGlobalStyle } from "styled-components"
import media from "../utils/media"
import Konsole from "../../static/Konsole0.5GX.ttf"

const scale = 1.2

export const Root = styled.main`
	/* Colors */
	--black: #141414;
	--darkgray: #48453C; /* hover */
	--gray: #626058; /* secondary text */
	--midgray: #A6A29D; /* tertiary text */
	--lightgray: #E0DDD8; /* border */
	--whitesmoke: #F5F4F0; /* background */
	--white: #FFF;
	--highlight: #F7DF63;
	--green: #60E48C;
	--red: #FF5A5A;

	/* Typography */
	--extrabold: 750;
	${media.smallDown`--bold: 680;`}
	${media.mediumUp`--bold: 630;`}
	${media.smallDown`--regular: 450;`}
	${media.mediumUp`--regular: 400;`}
	--wide: 60;
	--narrow: 46;
	font-variation-settings: "wght" var(--regular), "wdth" var(--wide);

	/* Sizes */
	${media.xSmallOnly`--m: 16px;`}
	${media.smallOnly`--m: 16px;`}
	${media.mediumOnly`--m: 17px;`}
	${media.largeOnly`--m: 18px;`}
	${media.xlargeOnly`--m: 19px;`}
	${media.xxlargeOnly`--m: 20px;`}
	--5xs: calc(var(--m) / ${Math.pow(scale, 12)});
	--4xs: calc(var(--m) / ${Math.pow(scale, 9)});
	--3xs: calc(var(--m) / ${Math.pow(scale, 5)});
	--xxs: calc(var(--m) / ${Math.pow(scale, 3)}); 
	--xs: calc(var(--m) / ${Math.pow(scale, 2)});
	--s: calc(var(--m) / ${scale});
	--l: calc(var(--m) * ${scale});
	--xl: calc(var(--m) * ${Math.pow(scale, 2)});
	--xxl: calc(var(--m) * ${Math.pow(scale, 3)});
	--3xl: calc(var(--m) * ${Math.pow(scale, 4)});
	--4xl: calc(var(--m) * ${Math.pow(scale, 5)});
	--5xl: calc(var(--m) * ${Math.pow(scale, 7)});
	--6xl: calc(var(--m) * ${Math.pow(scale, 9)});
	--7xl: calc(var(--m) * ${Math.pow(scale, 12)});
`

const GlobalStyle = createGlobalStyle`
	@font-face {
		font-family: Konsole;
		src: url(${Konsole}) format("truetype-variations");
		font-weight: 1 999;
		font-style: normal;
		font-display: block;
	}

	html {
		/* Prevent font scaling in landscape while allowing user zoom */
		-webkit-text-size-adjust: 100%;
		text-rendering: geometricPrecision;
		-webkit-font-feature-settings: "kern" 1;
		-webkit-font-smoothing: subpixel-antialiased;
	}
	
  body {
		margin: 0;
		padding: 0;
		font-family: Konsole, Helvetica, sans-serif;
		background-color: #FFF;
		color: #000;
		-webkit-tap-highlight-color: transparent;
	}

	strong,
	h1,
	h2,
	h3,
	th {
		font-variation-settings: "wght" var(--bold), "wdth" var(--wide);
	}
	
	::selection {
		background: #FFE04D;
	}

	h1 {
		margin-top: 0;
		font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);

		${media.xSmallOnly`
			font-size: var(--xxl);
			line-height: var(--4xl);
			margin-bottom: var(--l);
		`}
		${media.smallUp`
			font-size: var(--3xl);
			line-height: var(--5xl);
			margin-bottom: var(--xxl);
		`}
	}

	h2 {
		font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);
		margin-top: var(--5xl);
		padding-bottom: var(--s);
		font-size: var(--xxl);
		line-height: var(--3xl);
		border-bottom: 2px dashed var(--midgray);

		${media.xSmallOnly`
			margin-bottom: var(--l);
		`}
		${media.smallUp`
			margin-bottom: var(--xxl);
		`}
	}

	h3 {
		font-size: var(--l);
		line-height: var(--xxl);
		margin-top: var(--xxl);
		margin-bottom: var(--xxs);
	}

	h4 {
		line-height: var(--l);
  	font-size: var(--s);
		font-variation-settings: "wght" var(--bold), "wdth" var(--narrow);
		text-transform: uppercase;
		letter-spacing: 0.6px;
		margin-top: var(--xl);
	}

	h5,
	p,
	ul,
	ol,
	li,
	table,
	th,
	td {
		line-height: var(--xl);
		font-size: var(--m);
		margin: 0;
	}

	h3,
	h4,
	p {
		&:not(:last-child) {
			margin-bottom: var(--xxs);
		}
	}

	small {
		line-height: var(--m);
		font-size: var(--xs);
		font-variation-settings: "wght" var(--regular), "wdth" var(--narrow);
	}

	ul, ol {
		padding: 0;
		margin: var(--xxs) 0;
		list-style-type: none;
	}

	li {
		display: flex;
		&:not(:last-child) {
			margin-bottom: var(--xxs);
		}

		&::before {
			margin-right: var(--xxs);
		}
	}

	ul li {
		&::before {
			content: "→";
		}
	}

	ol li {
    display: flex;
		counter-increment: item;

    &::before {
      content: counter(item) ".";
			font-variation-settings: "wght" var(--bold), "wdth" var(--wide);
      margin-right: var(--3xs);
			line-height: var(--xl);
			font-size: var(--m);
    }
  }

	mark {
		background: var(--highlight);
	}

  a {
    color: var(--black);

    &:focus {
      outline-color: var(--black);
			outline-style: dashed;
			outline-width: 3px;
    }

		&:visited {
      color: var(--gray);
      outline-color: var(--gray);

			svg {
				fill: var(--gray);
			}
		}

    &:hover {
      color: var(--darkgray);
      outline-color: var(--darkgray);

			svg {
				fill: var(--darkgray);
			}
    }

    &:active {
      color: var(--black);
      outline-color: var(--black);
			outline: none;

			svg {
				fill: var(--black);
			}
    }

		&[disabled] {
			color: var(--lightgray);
      outline-color: var(--lightgray);
			outline: none;
			pointer-events: none;
			cursor: default;

			svg {
				fill: var(--lightgray);
			}
		}
	}

	main {
		table,
		figure {
			margin-top: var(--xl);
			margin-bottom: var(--xl);
		}
	}

	table {
		margin: 0;
    border: none;
    border-collapse: collapse;
    width: 100%;
	}

	th {
    text-align: left;
  }

	figure {
		margin: 0;
		padding: 0;
	}

	figcaption {
		margin-top: var(--3xs);
		color: var(--gray);
		line-height: var(--m);
		font-size: var(--xs);
	}

	@media print {
		body * {
			all: initial;
			font-family: sans-serif;
		}
		img, video, svg {
			display: none !important;
		}
	}
`

export const H3 = styled.h3`
  line-height: var(--xxl);
  font-size: var(--l);
  font-variation-settings: "wght" var(--bold), "wdth" var(--narrow);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  text-align: ${props => (props.centered ? "center" : "left")};
`

export default GlobalStyle
