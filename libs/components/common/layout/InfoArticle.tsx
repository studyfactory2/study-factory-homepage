import type { ReactNode } from 'react';

interface Props {
	title: string;
	intro: string;
	children: ReactNode;
}

export default function InfoArticle({ title, intro, children }: Props) {
	return (
		<main className="info-article">
			<h1>{title}</h1>
			<p className="info-article__intro">{intro}</p>
			{children}
		</main>
	);
}
