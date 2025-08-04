// 水滴のアニメーション
function createDropAnimation() {
	const drop = document.querySelector('.water-drop');

	// 初期位置
	gsap.set(drop, {
		y: 0,
		scale: 0.5,
		opacity: 1,
		top: 0,
	});

	// アニメーション開始
	gsap.to(drop, {
		duration: 2,
		y: 200,
		scale: 1,
		opacity: 1,
		ease: "power1.in",
		onComplete: () => {
			gsap.to(drop, {
				duration: 0.5,
				opacity: 0,
				scale: 0.2,
				y: 250,
				ease: "power1.out"
			});
		}
	});
}

// ボタン押下で水滴が落ちる
const button = document.querySelector('.animate-button');
button.addEventListener('click', createDropAnimation);
