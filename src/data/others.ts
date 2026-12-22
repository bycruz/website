import { github } from "./info";

/** What is not one of the three on the front page, and has no page of its own. */
export const others = [
	{
		name: "wonderland",
		link: `${github}/wonderland`,
		desc: "A UI library for LuaJIT. It draws beat.",
	},
	{
		name: "hood",
		link: `${github}/hood`,
		desc: "A graphics library for LuaJIT, on OpenGL and Vulkan.",
	},
	{
		name: "dasm",
		link: `${github}/dasm`,
		desc: "An x86-64 and RISC-V assembler library in Rust, for JIT and AOT compilers.",
	},
	{
		name: "webeditor",
		link: "https://github.com/devscribe-team/webeditor",
		desc: "A JSX rich text editor on ProseMirror.",
	},
	{
		name: "qun",
		link: `${github}/qun`,
		desc: "A game engine in C++ and OpenGL, made in a quarter for a class at Cal Poly.",
	},
];
