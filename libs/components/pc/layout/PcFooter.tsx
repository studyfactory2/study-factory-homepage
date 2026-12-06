import CompanyDetails from '../../common/layout/CompanyDetails';
import Link from 'next/link';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BRAND, COMPANY, FOOTER_LINK_GROUPS } from '../../../config';

const PcFooter = () => {
	return (
		<Box component="footer" className="pc-footer">
			<Stack direction="row" justifyContent="space-between" className="pc-footer__container">
				<Stack className="pc-footer__brand">
					<Typography component="span">{BRAND.englishName}</Typography>
					<Typography component="strong">{BRAND.koreanName}</Typography>
					<Typography component="p">공부를 지속할 수 있는 환경과 루틴을 만듭니다.</Typography>
					<CompanyDetails />
				</Stack>

				<Stack direction="row" className="pc-footer__links">
					{FOOTER_LINK_GROUPS.map((group) => (
						<Stack key={group.title} className="pc-footer__group">
							<Typography component="strong">{group.title}</Typography>
							{group.links.map((link) => (
								<Link key={link.href} href={link.href}>
									{link.label}
								</Link>
							))}
						</Stack>
					))}
				</Stack>

				<Stack className="pc-footer__contact">
					<Typography component="span">상담 및 문의</Typography>
					<a href={`mailto:${COMPANY.email}`} className="pc-footer__email">
						<span className="pc-footer__email-text">{COMPANY.email}</span>
						<ArrowOutwardIcon fontSize="small" />
					</a>
					<Stack className="pc-footer__phones">
						<a href={`tel:${COMPANY.phone}`}>
							<span>대표 전화</span>
							{COMPANY.phone}
						</a>
					</Stack>
				</Stack>
			</Stack>
		</Box>
	);
};

export default PcFooter;
