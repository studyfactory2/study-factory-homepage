import Link from 'next/link';
import InfoArticle from '../../libs/components/common/layout/InfoArticle';
import type { NextPage } from 'next';
import LayoutMain from '../../libs/components/common/layout/LayoutMain';
import SeoHead from '../../libs/components/common/seo/SeoHead';
import { createPageTitle } from '../../libs/config';

const ResearchLab: NextPage = () => {
	return (
		<>
			<SeoHead
				title={createPageTitle('Research Lab')}
				path="/research-lab"
				description="Study Factory Research Lab은 실제 공부 공간 운영에서 발견한 문제를 웹, PWA, 내부 시스템으로 해결하는 제품 개발 스튜디오입니다."
			/>
			<InfoArticle title="자격증공장 연구소" intro="Study Factory Research Lab은 수험생과 운영진이 매일 사용하는 학습 소프트웨어를 만드는 자격증공장의 내부 개발팀입니다.">
				<section>
					<h2>학습 공간에서 쓰는 도구</h2>
					<p>운영진이 출결과 좌석 현황을 확인하고, 수험생이 주간 계획을 일일 과제로 나누어 기록하는 도구를 직접 개발합니다. 현장에서 반복되는 입력과 확인 절차를 살펴 다음 개선 과제를 정합니다.</p>
					<Link href="/products/study-factory-app">Study Factory App 살펴보기</Link>
				</section>
				<section>
					<h2>집에서 이어가는 학습</h2>
					<p>자공온라인에서는 수험생이 집에서도 정해진 시간에 출석하고 집중 세션과 진도 기록을 이어갑니다. 개발팀은 수험생과 담당자의 피드백을 바탕으로 기록과 상담 흐름을 개선합니다.</p>
					<Link href="/jagong-online/about">재택근무반 이용 방식</Link>
				</section>
				<section>
					<h2>교육기관용 소프트웨어 연구</h2>
					<p>기관마다 다른 좌석 배정 방식과 학습 일정을 반영할 수 있도록 기존 관리 도구를 교육 SaaS로 고도화하고 있습니다.</p>
					<Link href="/contact">기관 도입·협력 문의</Link>
				</section>
			</InfoArticle>
		</>
	);
};

export default LayoutMain(ResearchLab);
