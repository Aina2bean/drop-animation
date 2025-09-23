gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.create({
	trigger: 'body',
	start: 'top top',
	bottom: 'bottom bottom',
	snap: {
		snapTo: 1 / 3,
		duration: {min: 0.2, max: 0.4},
		ease: 'power1.inOut'
	}
});

const sections = gsap.utils.toArray(".carousel");

gsap.to(".carousel-wrapper", {
  xPercent: -100 * (sections.length - 1), // 横に移動
  ease: "none",
  scrollTrigger: {
    trigger: ".carousel-section",
		start: "top top",
    pin: true,          // ここで縦スクロールを止める（固定）
    scrub: 1,           // 縦スクロール量に応じて横移動
    snap: 1 / (sections.length - 1), // 各要素でピタッと止まる
    end: () => "+=" + (window.innerWidth * (sections.length - 1))
  }
});