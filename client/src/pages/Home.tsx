import TypingContainer from "../components/TypingContainer";

const SAMPLE_CHALLENGE = {
	id: "1",
	content: `function quickSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  
  return [...quickSort(left), ...middle, ...quickSort(right)];
}`,
	language: "typescript",
	path: "src/algorithms/quicksort.ts",
};

const Home = () => {
	return (
		<div>
			<div>
				<Header />
				<main>
					<div>
						<TypingContainer text={SAMPLE_CHALLENGE.toString()} />
					</div>
				</main>
				<Footer />
			</div>
		</div>
	);
};

export default Home;
