import { COMPANY } from '../../../config';

const details = [
	['상호', COMPANY.legalName],
	['대표자', COMPANY.representative],
	['사업자등록번호', COMPANY.registrationNumber],
	['사업장 주소', COMPANY.address],
];

export default function CompanyDetails() {
	return <>{details.filter(([, value]) => value).map(([label, value]) => <p key={label}>{label} {value}</p>)}</>;
}
