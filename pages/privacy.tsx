import LayoutMain from '../libs/components/common/layout/LayoutMain';
import InfoArticle from '../libs/components/common/layout/InfoArticle';
import SeoHead from '../libs/components/common/seo/SeoHead';
import { COMPANY, createPageTitle } from '../libs/config';

function Privacy() {
	return (
		<>
			<SeoHead title={createPageTitle('개인정보처리방침')} path="/privacy" description="자격증공장은 학습 공간, 자공온라인 및 교육 제품에 대한 홈페이지 문의를 다음과 같이 처리합니다." />
			<InfoArticle title="개인정보처리방침" intro="자격증공장은 학습 공간, 자공온라인 및 교육 제품에 대한 홈페이지 문의를 다음과 같이 처리합니다.">
				<section>
					<h2>문의 접수와 이용 목적</h2>
					<p>전화 상담에서는 회신이 필요한 경우 연락처와 상담 내용을, 이메일 상담에서는 발신 주소와 이용자가 작성한 내용을 문의 확인·답변 및 요청한 후속 상담에 사용합니다. 문의 버튼을 누르면 기기의 전화 또는 메일 앱이 열립니다. 주민등록번호 등 상담에 불필요한 정보는 보내지 마세요.</p>
				</section>
				<section>
					<h2>보관 기간과 파기</h2>
					<p>상담 및 요청한 후속 조치가 끝나면 문의에 포함된 개인정보를 지체 없이 삭제합니다. 법령에 따라 보존할 의무가 있는 기록은 해당 기간 동안 별도로 보관한 뒤 파기합니다. 전자 기록은 복구하기 어려운 방식으로 삭제하고 종이 자료는 분쇄합니다.</p>
				</section>
				<section>
					<h2>제공과 보호</h2>
					<p>개인정보는 상담 업무에 필요한 담당자만 접근하도록 관리합니다. 정보주체의 동의가 있거나 법령이 허용하는 경우에만 제3자에게 제공합니다.</p>
				</section>
				<section>
					<h2>회원 서비스의 개인정보</h2>
					<p>오프라인 등록, 회원용 앱 및 자공온라인에서 처리하는 출결·좌석·학습 기록의 항목과 이용 조건은 해당 서비스의 등록 및 이용 안내에서 확인할 수 있습니다.</p>
				</section>
				<section>
					<h2>열람·정정·삭제 및 문의</h2>
					<p>본인 또는 적법한 대리인은 아래 연락처로 개인정보 열람·정정·삭제 또는 처리정지를 요청할 수 있습니다. 요청자의 권한을 확인한 뒤 관계 법령에 따라 처리하고 결과를 회신합니다.</p>
				</section>
				<p>문의처　<a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> · <a href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a></p>
				<p>시행일　2026년 12월 6일</p>
			</InfoArticle>
		</>
	);
}

export default LayoutMain(Privacy);
