import BrandPage from "@/components/BrandPage";
import { greencoastImageExamples } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Green Coast - Adamsco Sales Agency",
};

const GreencoastPage = () => {
	return (
		<BrandPage
			brandTitle="Green Coast"
			brandIntro="The elegance of free time with its timeless models, made with precious and ecological materials, finished with the best Made in Italy knowledge."
			brandDescription="Greencoast selects the best yarn, the softest wool and the finest cotton, combining them with advanced materials. The company, therefore, always creates new different performant items. Every time you wear a Greencoast item it's like wearing it for the first time again."
			brandImageHref="https://www.greencoast.it/en/"
			brandImageSrc="/images/greencoast.jpg"
			brandImageHeight={600}
			brandImageWidth={1200}
			brandImageExamples={greencoastImageExamples}
			brandImageExamplesHeight={1200}
			brandImageExamplesWidth={800}
			className="max-w-6xl"
		/>
	);
};
export default GreencoastPage;
