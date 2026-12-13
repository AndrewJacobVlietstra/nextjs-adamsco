import BrandPage from "@/components/BrandPage";
import { holebrookImageExamples } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Holebrook - Adamsco Sales Agency",
};

const HolebrookPage = () => {
	return (
		<BrandPage
			brandTitle="Holebrook"
			brandIntro="They were born on the Swedish west coast, where the ever-changing weather of the Kattegat is a constant presence."
			brandDescription="For more than twenty years, the wind, the sea, and the shifting seasons have remained their source of inspiration in the creation of knitwear. Knitting is more than a tradition to Holebrook - it is their craft and passion. They don't chase trends. Instead, they believe in a future built on slow, thoughtful fashion. Holebrook's ambition is to create garments that are truly valued and worn for decades. All their garments are produced in Europe and are available across 13 markets worldwide - bringing Scandinavian craftsmanship and enduring design to customers around the globe."
			brandImageHref="https://www.holebrook.com/en-ca/"
			brandImageSrc="/images/holebrook.webp"
			brandImageHeight={600}
			brandImageWidth={1200}
			brandImageExamples={holebrookImageExamples}
			brandImageExamplesHeight={1000}
			brandImageExamplesWidth={800}
			className="max-w-6xl"
		/>
	);
};
export default HolebrookPage;
