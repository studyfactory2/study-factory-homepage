import { useState } from 'react';
import Link from 'next/link';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { COMPANY } from '../../../config';

export default function ContactForm() {
	const [message, setMessage] = useState('');

	async function copyContact(value: string, label: string) {
		try {
			await navigator.clipboard.writeText(value);
			setMessage(`${label} 복사를 완료했습니다.`);
		} catch {
			setMessage('연락처를 선택해 직접 복사해 주세요.');
		}
	}

	return (
		<Stack component="section" className="contact-form" aria-label="상담 연락처">
			<h2>전화 상담</h2>
			<strong className="contact-phone">{COMPANY.phone}</strong>
			<p>좌석 이용과 등록 상담은 대표 전화로 문의해 주세요. 연결이 어려운 시간에는 이메일로 문의를 남겨 주세요.</p>
			<Button component="a" variant="contained" href={`tel:${COMPANY.phone}`}>전화 걸기</Button>
			<Button variant="outlined" onClick={() => copyContact(COMPANY.phone, '전화번호')}>전화번호 복사</Button>
			<h2>이메일 문의</h2>
			<p>메일은 24시간 보내실 수 있습니다. 담당자가 운영 시간 중 접수 순서대로 회신합니다.</p>
			<strong>{COMPANY.email}</strong>
			<Button component="a" variant="outlined" href={`mailto:${COMPANY.email}`}>메일 작성하기</Button>
			<Button variant="outlined" onClick={() => copyContact(COMPANY.email, '이메일 주소')}>이메일 주소 복사</Button>
			<span role="status">{message}</span>
			<p>메일 앱이 열리지 않으면 주소를 복사해 사용 중인 메일에서 보내 주세요.</p>
			<Link href="/privacy">개인정보처리방침</Link>
		</Stack>
	);
}
