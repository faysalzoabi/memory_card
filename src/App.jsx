import { useState } from "react";
import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";

const cardValues = [
	"🍎",
	"🍌",
	"🍇",
	"🍊",
	"🍓",
	"🥝",
	"🍑",
	"🍒",
	"🍎",
	"🍌",
	"🍇",
	"🍊",
	"🍓",
	"🥝",
	"🍑",
	"🍒",
];

const createCards = () =>
	cardValues.map((value, index) => ({
		id: index,
		value,
		isFlipped: false,
		isMatched: false,
	}));

function App() {
	const [cards, setCards] = useState(createCards);
	const [flippedCards, setFlippedCards] = useState([]);
	const [matchCards, setMatchCards] = useState([]);

	const handleCardClick = (card) => {
		if (card.isFlipped || card.isMatched) {
			return;
		}
		// update the card flip state
		const newCards = cards.map((c) => {
			if (c.id === card.id) {
				return { ...c, isFlipped: true };
			} else {
				return c;
			}
		});

		setCards(newCards);

		const newFlippedCards = [...flippedCards, card.id];
		setFlippedCards(newFlippedCards);

		//check  for match if two cards are flipped

		if (flippedCards.length === 1) {
			const firstCard = cards[flippedCards[0]];

			if (firstCard.value === card.value) {
				setTimeout(() => {
					setMatchCards((prev) => [...prev, firstCard.id, card.id]);

					setCards((prev) =>
						prev.map((c) => {
							if (c.id === card.id || c.id === firstCard.id) {
								return { ...c, isMatched: true };
							} else {
								return c;
							}
						})
					);

					setFlippedCards([]);
				}, 500);
			} else {
				// flip back card 1 and card 2
				setTimeout(() => {
					const flippedBackCard = newCards.map((c) => {
						if (newFlippedCards.includes(c.id) || c.id === card.id) {
							console.log(c.value);
							return { ...c, isFlipped: false };
						} else {
							return c;
						}
					});
					setCards(flippedBackCard);
					setFlippedCards([]);
				}, 1000);
			}
		}
	};

	return (
		<div className="app">
			<GameHeader scores={3} moves={10} />
			<div className="cards-grid">
				{cards.map((card) => (
					<Card key={card.id} card={card} onClick={handleCardClick} />
				))}
			</div>
		</div>
	);
}

export default App;
