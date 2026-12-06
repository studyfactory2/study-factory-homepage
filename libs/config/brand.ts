export const COMPANY_EMAIL = 'contact@studyfactorylab.com';

export const COMPANY = {
	// 사업자등록증과 대조 후 공개할 상호(예: 자격증공장 독서실), 대표자, 등록번호, 주소를 입력합니다.
	legalName: '',
	representative: '',
	registrationNumber: '',
	address: '',
	email: COMPANY_EMAIL,
	phone: '051-757-5134',
} as const;

export const BRAND = {
	koreanName: '자격증공장',
	englishName: 'Study Factory',
	labName: 'Study Factory Research Lab',
	sloganKo: '가능성의 증명',
	sloganEn: 'The Proof of Potential',
	location: 'Busan, South Korea',
	researchLabPhone: '051-636-5134',
} as const;

export const EXAM_TYPES = [
	'변호사',
	'변리사',
	'회계사',
	'감정평가사',
	'세무사',
	'노무사',
	'임용고시',
	'공무원',
	'공기업',
];
