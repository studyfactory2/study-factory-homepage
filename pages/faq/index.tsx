import Link from 'next/link';
import InfoArticle from '../../libs/components/common/layout/InfoArticle';
import type { NextPage } from 'next';
import LayoutMain from '../../libs/components/common/layout/LayoutMain';
import SeoHead from '../../libs/components/common/seo/SeoHead';
import { createPageTitle } from '../../libs/config';

const Faq: NextPage = () => {
	return (
		<>
			<SeoHead
				title={createPageTitle('FAQ')}
				path="/faq"
				description="자격증공장 이용 상담 전 자주 묻는 질문과 좌석, 체험, 앱 사용, 상담 흐름을 정리합니다."
			/>
			<InfoArticle title="자주 묻는 질문" intro="학습 공간 이용부터 재택근무반 참여, 기관 도입 상담까지 안내합니다.">
				<details>
					<summary>누가 이용할 수 있나요?</summary>
					<p>전문자격시험, 임용시험, 공무원·공기업 시험 등을 준비하며 규칙적인 공부 환경이 필요한 성인 수험생을 대상으로 합니다.</p>
				</details>
				<details>
					<summary>오프라인 학습 공간은 어떻게 이용하나요?</summary>
					<p>부산 자격증공장의 지정된 공간에서 출석하고 좌석을 이용합니다. 희망 시작일과 이용 기간을 알려 주시면 이용 가능한 좌석과 등록 절차를 안내합니다.</p>
				</details>
				<details>
					<summary>등록 전에 좌석과 비용을 확인할 수 있나요?</summary>
					<p>대표 전화로 희망 일정을 알려 주세요. 상담 시점의 잔여 좌석과 이용료, 방문 가능 시간을 함께 확인할 수 있습니다.</p>
				</details>
				<details>
					<summary>자공온라인 재택근무반에서는 어떻게 공부하나요?</summary>
					<p>집에서 온라인으로 출석해 집중 세션에 참여합니다. 하루 공부를 마친 뒤 학습 기록을 남기고 피드백을 바탕으로 다음 계획을 세웁니다.</p>
				</details>
				<details>
					<summary>Study Factory App은 어디에 쓰나요?</summary>
					<p>오프라인 회원이 예약, 출석, 멤버십, 공지와 상담을 확인하는 모바일 웹 앱입니다. 처음 이용하는 회원에게는 등록 시 접속 방법을 안내합니다.</p>
				</details>
				<details>
					<summary>교육기관도 제품 도입을 문의할 수 있나요?</summary>
					<p>기관의 학습 운영 방식과 필요한 기능을 이메일로 보내 주세요. 연구소에서 출결·좌석·학습 계획 관리 도구의 적용 가능성을 검토해 회신합니다.</p>
				</details>
				<details>
					<summary>상담이나 이용 중 문의는 어디로 보내나요?</summary>
					<p>문의 페이지에서 대표 전화로 연결하거나 회사 이메일 주소를 복사할 수 있습니다. 이용 중인 서비스와 궁금한 점을 알려 주세요.</p>
				</details>
				<Link href="/contact">상담 연락처 보기</Link>
			</InfoArticle>
		</>
	);
};

export default LayoutMain(Faq);
