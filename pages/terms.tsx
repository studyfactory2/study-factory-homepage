import LayoutMain from '../libs/components/common/layout/LayoutMain';
import InfoArticle from '../libs/components/common/layout/InfoArticle';
import SeoHead from '../libs/components/common/seo/SeoHead';
import { COMPANY, createPageTitle } from '../libs/config';

function Terms() {
	return (
		<>
			<SeoHead title={createPageTitle('이용약관')} path="/terms" description="이 약관은 자격증공장 홈페이지에서 서비스 정보를 열람하고 이용 상담을 요청할 때 적용됩니다." />
			<InfoArticle title="이용약관" intro="이 약관은 자격증공장 홈페이지에서 서비스 정보를 열람하고 이용 상담을 요청할 때 적용됩니다.">
				<section>
					<h2>서비스와 이용 신청</h2>
					<p>홈페이지에서는 부산 학습 공간, 회원용 Study Factory App, 자공온라인 재택근무반을 소개합니다. 전화나 이메일로 이용 조건을 문의할 수 있으며, 문의만으로 좌석 예약이나 유료 등록이 확정되지는 않습니다.</p>
				</section>
				<section>
					<h2>교육 서비스 이용 조건</h2>
					<p>이용 기간, 요금, 좌석 배정, 온라인 참여 일정은 선택한 서비스의 등록 과정에서 확인합니다. 변경·취소·환불은 등록 시 안내한 조건과 관계 법령에 따르며 법령이 보장하는 이용자의 권리는 유지됩니다.</p>
				</section>
				<section>
					<h2>이용자의 책임</h2>
					<p>타인의 연락처를 도용하거나 허위 문의로 상담을 방해해서는 안 됩니다. 홈페이지의 사진과 교육 자료를 권리자의 허락 없이 영리 목적으로 복제하거나 배포할 수 없습니다.</p>
				</section>
				<section>
					<h2>이용 안내 변경과 분쟁</h2>
					<p>서비스 내용이나 이 약관이 바뀌면 홈페이지에 변경 사항과 적용 시점을 안내합니다. 이용 중 불편이나 분쟁이 발생하면 아래 연락처로 접수할 수 있으며 관계 법령에 따라 해결합니다.</p>
				</section>
				<p>문의처　<a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> · <a href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a></p>
				<p>시행일　2026년 12월 6일</p>
			</InfoArticle>
		</>
	);
}

export default LayoutMain(Terms);
