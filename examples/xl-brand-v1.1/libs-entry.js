import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
gsap.registerPlugin(ScrollTrigger, SplitText)
window.gsap = gsap
window.ScrollTrigger = ScrollTrigger
window.SplitText = SplitText
window.THREE = THREE
window.OrbitControls = OrbitControls
