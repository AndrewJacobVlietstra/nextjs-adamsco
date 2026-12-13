import BrandPage from "@/components/BrandPage";
import { ethnicBlueImageExamples } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Ethnic Blue - Adamsco Sales Agency",
};

const EthnicBluePage = () => {
	return (
		<BrandPage
			brandTitle="Ethnic Blue"
			brandIntro="French elegance meets the expertise of their family-owned factory in Portugal. Designed to last, made to be worn for years."
			brandDescription="Since 1994, Ethnic Blue has brought together two families united by the same passion: one rooted in Portugal with generations of manufacturing expertise, and the other in Paris with a talent for creating elegant, timeless designs. From the selection of yarns to the final stitch, every garment is made in Portugal using exclusive fabrics developed in their own factory. Soft-touch knits, signature piqué, deep colours and carefully considered finishes make each piece comfortable, elegant and designed to last."
			brandImageHref="https://www.ethnicblue.com/en/"
			brandImageSrc="/images/ethnic-blue.jpg"
			brandImageHeight={475}
			brandImageWidth={1200}
			brandImageExamples={ethnicBlueImageExamples}
			brandImageExamplesHeight={475}
			brandImageExamplesWidth={800}
			className="max-w-6xl"
		/>
	);
};
export default EthnicBluePage;
