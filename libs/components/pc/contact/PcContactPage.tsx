import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ContactForm from '../../common/forms/ContactForm';

const PcContactPage = () => {
	return (
		<Box component="main" className="contact-page pc-contact-page">
			<Stack direction="row" justifyContent="space-between" className="pc-contact-page__grid">
				<Stack className="pc-page-hero">
					<Typography component="span" className="section-kicker">
						Contact
					</Typography>
					<Typography component="h1">상담 및 문의</Typography>
					<Typography component="p">학습 공간 이용, 재택근무반 참여, 제품 도입과 제휴에 대해 문의해 주세요.</Typography>
				</Stack>
				<ContactForm />
			</Stack>
		</Box>
	);
};

export default PcContactPage;
