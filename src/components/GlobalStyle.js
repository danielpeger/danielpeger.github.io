import React, { useEffect, useState } from "react"
import styled, { createGlobalStyle, css } from "styled-components"
import Bowser from "bowser"
import media from "../utils/media"
import Konsole from "../../static/Konsole0.5GX.ttf"

const scale = 1.16

const RootElement = styled.main`
	/* Colors */
	--black: #000;
	--darkgray: #484848;
	--gray: #7d7d7d;
	--lightgray: #f5f5f5;
	--white: #fff;
	--highlight: #F7DF63;

	/* Typography */
	--bold: 670;
	--regular: ${props => (props.device === "mobile" ? 500 : 425)};
	--wide: 61;
	--narrow: 47;
	font-variation-settings: "wght" var(--regular), "wdth" var(--wide);

	/* Sizes */
	${media.xSmallOnly`--m: 17px;`}
	${media.smallOnly`--m: 19px;`}
	${media.mediumOnly`--m: 20px;`}
	${media.largeOnly`--m: 21px;`}
	${media.xLargeOnly`--m: 23px;`}
	--8xs: calc(var(--m) / ${Math.pow(scale, 9)});
	--7xs: calc(var(--m) / ${Math.pow(scale, 8)});
	--6xs: calc(var(--m) / ${Math.pow(scale, 7)});
	--5xs: calc(var(--m) / ${Math.pow(scale, 6)});
	--4xs: calc(var(--m) / ${Math.pow(scale, 5)});
	--3xs: calc(var(--m) / ${Math.pow(scale, 4)});
	--xxs: calc(var(--m) / ${Math.pow(scale, 3)});
	--xs: calc(var(--m) / ${Math.pow(scale, 2)});
	--s: calc(var(--m) / ${scale});
	--l: calc(var(--m) * ${scale});
	--xl: calc(var(--m) * ${Math.pow(scale, 2)});
	--xxl: calc(var(--m) * ${Math.pow(scale, 3)});
	--3xl: calc(var(--m) * ${Math.pow(scale, 4)});
	--4xl: calc(var(--m) * ${Math.pow(scale, 5)});
	--5xl: calc(var(--m) * ${Math.pow(scale, 6)});
	--6xl: calc(var(--m) * ${Math.pow(scale, 7)});
	--7xl: calc(var(--m) * ${Math.pow(scale, 8)});
	--8xl: calc(var(--m) * ${Math.pow(scale, 9)});
	--9xl: calc(var(--m) * ${Math.pow(scale, 10)});
	--10xl: calc(var(--m) * ${Math.pow(scale, 11)});

	strong,
	h1,
	h2,
	h3 {
		font-weight: 400;
		${props =>
      (props.browser === "Safari" || props.os === "iOS") &&
      css`
        letter-spacing: -1px;
      `};
	}
`

export const Root = ({ className, children }) => {
  const [browser, setBrowser] = useState("")
  const [device, setDevice] = useState("")
  const [os, setOs] = useState("")
  useEffect(() => {
    const bowser = Bowser.getParser(window.navigator.userAgent)
    setBrowser(bowser.getBrowserName())
    setDevice(bowser.getPlatformType())
    setOs(bowser.getOSName())
  }, [browser, setBrowser, device, setDevice, os, setOs])
  return (
    <RootElement browser={browser} device={device} os={os}>
      {children}
    </RootElement>
  )
}

const GlobalStyle = createGlobalStyle`
	@font-face {
		font-family: Konsole;
		src: url(${Konsole}) format("truetype-variations");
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
		font-family: Konsole;
		font-weight: 400;
		background-color: #FFF;
		color: #000;
	}

	strong, h1, h2 {
		font-variation-settings: "wght" var(--bold), "wdth" var(--wide);
	}
	
	::selection {
		background: #FFE04D;
	}

	h1,
	h2,
	h3,
	p,
	li {
		margin-top: 0;
		&:not(:last-child) {
			margin-bottom: var(--xs);
		}
		&:last-child {
			margin-bottom: 0;
		}
	}

	* + h2 {
		margin-top: var(--xl);
	}

	h1 {
		font-size: var(--xl);
		line-height: var(--3xl);
	}

	h2 {
		${media.mediumUp`
			line-height: var(--xxl);
			font-size: var(--l);
		`}
		${media.smallDown`
			line-height: var(--xl);
			font-size: var(--m);
		`}
	}

	p,
	ul,
	ol {
		line-height: var(--xl);
		font-size: var(--m);
	}

	h3 {
		line-height: var(--l);
  	font-size: var(--s);
		font-variation-settings: "wght" var(--bold), "wdth" var(--narrow);
		text-transform: uppercase;
	}

	small {
		line-height: var(--m);
		font-size: var(--xs);
		font-variation-settings: "wght" calc(var(--regular) + 50), "wdth" var(--narrow);
	}

	ul, ol {
		padding: 0;
		margin: 0;
		list-style-type: none;
	}

	ol li {
    display: flex;
		counter-increment: item;

    &::before {
      content: counter(item) ".";
			font-variation-settings: "wght" var(--bold), "wdth" var(--wide);
      margin-right: var(--4xs);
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
		&:visited,
    &:hover {
      color: var(--darkgray);
      outline-color: var(--darkgray);

			svg {
				fill: var(--darkgray);
			}
    }
    &:active {
      color: var(--gray);
      outline-color: var(--gray);
			outline: none;

			svg {
				fill: var(--gray);
			}
    }
	}
`

export default GlobalStyle
