export const COMPANY_LINKS = [
	{ label: '회사 소개', href: '/about' },
	{ label: '제품·서비스', href: '/products' },
	{ label: '문의', href: '/contact' },
	{ label: '개인정보처리방침', href: '/privacy' },
	{ label: '이용약관', href: '/terms' },
];

const serviceLinks = [
	{ label: '학습 공간', href: '/study-factory' },
	{ label: '재택근무반', href: '/jagong-online' },
];

export const NAVIGATION_ITEMS = [...serviceLinks, ...COMPANY_LINKS];

export const FOOTER_LINK_GROUPS = [
	{ title: '서비스', links: serviceLinks },
	{ title: '회사 안내', links: COMPANY_LINKS },
	{ title: '도움말', links: [{ label: '자주 묻는 질문', href: '/faq' }] },
];
