import React from "react";
import styled from "styled-components"
import GlobalStyle, { Root } from "../components/GlobalStyle"

const Header = styled.h3`
	margin-top: var(--l);
	display: flex;
	justify-content: space-between;
	width: 100%;
`;

const Intro = styled.section`
	height: calc(100vh - 2 * (var(--l) + var(--l) + var(--m) + var(--s)));
	grid-column: 1 / 7;
	display: flex;
	align-items: center;
`;

export default function FrontPage() {
	return (
		<Root>
      <GlobalStyle />
			<Header><span>Daniel Péger</span><span>✣</span></Header>
			<Intro>
				<p>
					<a href="https://index.hu/">Index.hu</a> is Hungary's largest online news publisher. 
					More importantly it's one of the few remaining mainstream sources independent from the hungarian government.
				</p>
				<p>

				</p>
			</Intro>
		</Root>
	)
}
