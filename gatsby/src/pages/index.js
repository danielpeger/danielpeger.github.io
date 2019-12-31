import React from "react";
import styled from "styled-components"
import media from "../utils/media"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Section from "../components/Section"
import { Link } from "gatsby"
import Index from "../../static/work/index.svg"
import Kinja from "../../static/work/kinja.svg"
import CCBP from "../../static/work/ccbp.svg"
import Mail from "../../static/icon/mail.svg"
import Github from "../../static/icon/github.svg"
import Codepen from "../../static/icon/codepen.svg"
import Linkedin from "../../static/icon/linkedin.svg"
import IntroHighlight from "../../static/highlight/IntroHighlight.svg"
import AboutHighlight from "../../static/highlight/AboutHighlight.svg"

const Header = styled(Section)`
	h3 {
		margin-bottom: 0;
		display: flex;
		justify-content: space-between;

		${media.mediumDown`
			margin-top: var(--xl);
		`}
		${media.largeUp`
			margin-top: var(--xxl);
		`}
	}
`;

const Intro = styled(Section)`
	place-items: center;

	${media.mediumDown`
		height: calc(100vh - 2 * (var(--xxxl) + var(--m)));
	`}
	${media.largeUp`
		height: calc(100vh - 2 * (var(--xxxl) + var(--m)));
	`}

	h1 {
		font-variation-settings: "wght" 500, "wdth" 60;
		font-weight: 400;
	}
`;

const Ul = styled.ul`
	list-style-type: none;
	padding: 0;
	margin: 0;
`;

const A = styled.a`
	display: flex;
	align-items: center;

	svg {
		margin-right: var(--xxxs);
		fill: currentColor;
	}
`;

const Work = styled(Section)`
	margin-bottom: var(--xxxxl) !important;
`;

const Foot = styled(Section)`
	margin-bottom: calc(var(--xxxxl) + var(--l)) !important;
`;

const Card = styled(Link)`
	grid-column: span 2;
	text-decoration: none;
	${media.xSmallOnly`
		&:not(:last-child) {
			margin-bottom: var(--s);
		}
	`}

	h3 {
		margin-top: var(--xxs);
		margin-bottom: 0;
	}

	svg {
		width: 100%;
    height: auto;
		display: block;
	}

	&:hover svg {
		filter: brightness(105%);
	}

	&:active svg {
		filter: brightness(110%);
	}
`;

const Aside = styled.aside`
	grid-column: 1 / 8;
	${media.mediumOnly`
		grid-column: 1 / 6;
	`}
	${media.smallOnly`
		grid-column: 1 / 6;
	`}
	${media.xSmallOnly`
		grid-column: 1 / -1;
	`}
`;

const IntroMark = styled.mark`
	background: url('${IntroHighlight}');
	background-repeat: no-repeat;
	background-size: 100%;
	background-position: center;
	color: var(--black);
`;

const AboutMark = styled.mark`
	background: url('${AboutHighlight}');
	background-repeat: no-repeat;
	background-size: 100%;
	background-position: center;
	color: var(--black);
`;

const Links = styled.aside`
	grid-column: 10 / 13;

	${media.mediumOnly`
		grid-column: 7 / 9;
	`}

	${media.smallDown`
		display: contents;

		div {
			margin-top: var(--xxxxl);
		}
	`}

	${media.smallOnly`
		div {
			grid-column: span 3;
		}
	`}

	${media.xSmallOnly`
		div {
			grid-column: span 2;
		}
	`}

	div:first-child {
		${media.largeUp`
			margin-bottom: var(--xxl);
		`}

		${media.mediumOnly`
			margin-bottom: var(--xxl);
		`}
	}
`;

export default function FrontPage() {
	return (
		<Root>
      <GlobalStyle />
			<Header><h3>Daniel Péger<span>✣</span></h3></Header>
			<Intro>
				<Aside>
					<h1>
						<strong>Hello friend!</strong> I’m a <IntroMark>UI designer and developer</IntroMark>, 
						currently working at <a href="https://gizmodo.com/">gizmodo</a>, 
						previously <a href="https://index.hu/">index.hu</a> and <a href="https://battlejungle.com/">battlejungle</a>.
					</h1>
				</Aside>
			</Intro>
			<Work>
				<h2>Work</h2>
				<Card to="/indexhu">
					<Index/>
					<h3>Index for iOS</h3>
				</Card>
				<Card to="/kinja">
					<Kinja/>
					<h3>Kinja design system</h3>
				</Card>
				<Card to="/ccbp">
					<CCBP/>
					<h3>Creative Code Budapest</h3>
				</Card>
			</Work>
			<Foot>
				<Aside>
					<h2>About</h2>
					<p>I love building useful things, explaining ideas, making sense of complexity. I'm a <AboutMark>generalist</AboutMark>, driven by the vision of tech enhancing humanity.</p>
					<p>I've studied economics in Budapest & Dublin, and been working in the media industry in product designer and frontend developer roles since 2016.</p>
					<p>When not at the desk you can find me out in a swimming pool, cinema or hiking in the mountains.</p>
					<p><a href="">Check out my CV to learn more</a>, and don't hesitate to <a href="mailto:pegerdaniel@gmail.com">get in touch</a> if you have a cool idea!</p>
				</Aside>
				<Links>
					<div>
						<h2>Contact</h2>
						<Ul>
							<li><A href="mailto:pegerdaniel@gmail.com"><Mail />Mail</A></li>
						</Ul>
					</div>
					<div>
						<h2>On the web</h2>
						<Ul>
							<li><A href="https://github.com/danielpeger"><Github />Github</A></li>
							<li><A href="https://codepen.io/danielpeger"><Codepen />Codepen</A></li>
							<li><A href="https://www.linkedin.com/in/danielpeger/"><Linkedin />Linkedin</A></li>
						</Ul>
					</div>
				</Links>
			</Foot>
		</Root>
	)
}
