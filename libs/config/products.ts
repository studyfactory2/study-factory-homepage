export type ProductSlug = 'jagong-online' | 'study-factory-app' | 'research-lab';

export interface ProductConfig {
	slug: ProductSlug;
	category: string;
	name: string;
	summary: string;
	description: string;
	status: '운영 중' | '연구·개발';
	href?: string;
}

export const PRODUCTS: ProductConfig[] = [
	{
		slug: 'jagong-online',
		category: '원격 학습 서비스',
		name: '자공온라인 재택근무반',
		summary: '집에서 공부하는 수험생을 위한 온라인 관리반입니다.',
		description:
			'수험생은 집에서 온라인으로 출석하고 집중 세션에 참여합니다. 학습을 마치면 오늘의 진도를 기록하고 피드백을 받아 다음 계획을 세웁니다.',
		status: '운영 중',
		href: 'https://jagongonline.com',
	},
	{
		slug: 'study-factory-app',
		category: 'PWA Platform',
		name: 'Study Factory App',
		summary: '예약, 출석, 멤버십, 공지, 상담 흐름을 모바일에서 빠르게 사용할 수 있는 운영 앱입니다.',
		description:
			'자격증공장의 실제 운영 경험을 바탕으로 만든 PWA입니다. 수험생과 운영자가 반복적으로 쓰는 기능을 가볍고 정확하게 연결합니다.',
		status: '운영 중',
		href: 'https://studyfactoryapp.vercel.app',
	},
	{
		slug: 'research-lab',
		category: '교육 소프트웨어 연구',
		name: 'Research Lab',
		summary: '내부 개발팀이 현장 운영 도구를 교육기관용 SaaS로 발전시키고 있습니다.',
		description:
			'Study Factory Research Lab은 공부 공간을 운영하며 발견한 문제를 웹 제품으로 해결하는 작은 기술 팀입니다. 출결·좌석·학습 계획 관리 도구를 자체 개발하고, 여러 교육기관이 각자의 운영 방식에 맞게 사용할 수 있도록 고도화하고 있습니다.',
		status: '연구·개발',
	},
];

export const getProductBySlug = (slug: string) => PRODUCTS.find((product) => product.slug === slug);
