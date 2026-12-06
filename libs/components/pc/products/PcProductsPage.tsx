import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ProductCard from '../../common/cards/ProductCard';
import { PRODUCTS } from '../../../config';

const PcProductsPage = () => {
	return (
		<Box component="main" className="products-page pc-products-page">
			<Stack className="pc-page-hero">
				<Typography component="span" className="section-kicker">
					Products
				</Typography>
				<Typography component="h1">자격증공장의 루틴을 제품으로 만듭니다.</Typography>
				<Typography component="p">부산 학습 공간과 회원용 Study Factory App, 재택근무반 자공온라인을 운영합니다. 연구소는 현장에서 사용하는 관리 도구를 교육기관용 SaaS로 발전시키고 있습니다.</Typography>
			</Stack>

			<Stack direction="row" className="pc-products-page__grid">
				{PRODUCTS.map((product) => (
					<ProductCard key={product.slug} product={product} />
				))}
			</Stack>
		</Box>
	);
};

export default PcProductsPage;
