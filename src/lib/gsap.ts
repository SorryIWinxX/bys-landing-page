import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { EaselPlugin } from "gsap/EaselPlugin";
import { Flip } from "gsap/Flip";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { MotionPathHelper } from "gsap/MotionPathHelper";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// ScrollSmoother requires ScrollTrigger
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(
	Draggable,
	DrawSVGPlugin,
	EaselPlugin,
	Flip,
	InertiaPlugin,
	MotionPathHelper,
	MorphSVGPlugin,
	ScrollTrigger,
	ScrollSmoother,
	SplitText,
);

export {
	gsap,
	Draggable,
	DrawSVGPlugin,
	EaselPlugin,
	Flip,
	InertiaPlugin,
	MotionPathHelper,
	MorphSVGPlugin,
	ScrollTrigger,
	ScrollSmoother,
	SplitText,
};
