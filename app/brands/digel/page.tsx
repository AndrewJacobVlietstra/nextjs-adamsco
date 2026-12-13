import BrandPage from "@/components/BrandPage";
import { digelImageExamples } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Digel - Adamsco Sales Agency",
};

const DigelPage = () => {
	return (
		<BrandPage
			brandTitle="Digel"
			brandIntro="What began in Nagold is today an internationally oriented menswear brand. As a family business, Digel combines their experience in menswear tailoring with the ambition to develop clothing for modern life."
			brandDescription="Since their founding in Nagold, the world has changed - and with it, the demands on men's fashion. What has remained is their connection to men's tailoring. What has evolved are the ideas, materials, and possibilities. Their story is part of what makes Digel who it is today. And it continues."
			brandImageHref="https://digel.com/en"
			brandImageSrc="/images/digel.avif"
			brandImageHeight={600}
			brandImageWidth={1500}
			brandImageExamples={digelImageExamples}
			brandImageExamplesHeight={800}
			brandImageExamplesWidth={1000}
			className="max-w-6xl"
		/>
	);
};
export default DigelPage;
