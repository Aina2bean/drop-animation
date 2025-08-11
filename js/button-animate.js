function createDropAnimation() {
	const drop = document.createElement('div');
	drop.classList.add('water-drop');
	const button = document.querySelector('.animate-button');
	button.appendChild(drop);

	// 水滴が落ちるアニメーション
	const tl = gsap.timeline({
		onComplete: () => drop.remove()
	});
	// 初期位置
	tl.set(drop, { y: 35, scaleX: 1, scaleY: 1, opacity: 1 })
		// 落ち始め
		.to(drop, {
			duration: 0.3,
			ease: 'power1.in'
		}, 0)
		.to(drop, {
			y: 100,
			scaleX: 0.7,
			scaleY: 2,
			duration: 0.5,
			ease: 'power2.in'
		}, 0)
		// 着地直後
		.to(drop, {
			scaleX: 2,
			scaleY: 0.6,
			duration: 0.15,
			ease: 'power1.out'
		})
		// 揺れる動作
		.to(drop, {
			scaleX: 1,
			scaleY: 1,
			duration: 0.4,
			ease: 'elastic.out(1, 0.3)'
		});
}

// ボタン押下で水滴が落ちる
const button = document.querySelector('.animate-button');
button.addEventListener('click', createDropAnimation);