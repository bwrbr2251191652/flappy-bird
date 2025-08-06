const area = document.getElementById("area");
let pipe = {
	el: document.getElementById("pipe"),
	w: 10,
	h: 100,
	x: 100
}
let tPipe = {
	el: document.getElementById("tPipe"),
	w: pipe.w,
	h: 0,
	x: pipe.x,
	y: 0
}
let hole = {
	el: document.getElementById("hole"),
	h: 20,
	y: 0
}
let bPipe = {
	el: document.getElementById("bPipe"),
	w: pipe.w,
	h: 0,
	x: pipe.x,
	y: 0
}
let bird = {
	el: document.getElementById("bird"),
	w: 4, // bird.el.getBoundingClientRect().width,
	h: 4, // bird.el.getBoundingClientRect().height,
	x: 8, // bird.el.getBoundingClientRect().left,
	y: 48, // bird.el.getBoundingClientRect().top,
	up: false
}

let score = 0;
let rAF;

document.addEventListener("keydown", keydown);
document.addEventListener("keyup", keyup);
document.addEventListener("mousedown", keydown);
document.addEventListener("mouseup", keyup);

function keydown(event){
	if(event.repeat){
		//bird.up = false;
		return;
	}
	if(event.code === "KeyW" || event.type === "mousedown") bird.up = true;
	if(event.code === "KeyR") start();
}
function keyup(event){
	if(event.code === "KeyW" || event.type === "mouseup") bird.up = false;
}
function setPipe(){
	let range = 100 - hole.h;
	let randHeight = Math.random() * range;
	tPipe.h = randHeight;
	tPipe.y = 0;
	hole.y = tPipe.h;
	bPipe.h = range - randHeight;
	bPipe.y = tPipe.h + hole.h;
	tPipe.el.style.height = `${tPipe.h}dvh`;
	hole.el.style.height = `${hole.h}dvh`;
	hole.el.style.top = `${hole.y}dvh`;
	bPipe.el.style.height = `${bPipe.h}dvh`;
	bPipe.el.style.top = `${bPipe.y}dvh`;
}
function collision(a, b){
	return(
		a.x >= b.x - a.w &&
		a.x <= b.x + b.w &&
		a.y >= b.y - a.h &&
		a.y <= b.y + b.h
	)
}
function start(){
	pipe.x = 100;
	bird.y = 48;
	setPipe();
	cancelAnimationFrame(rAF);
	function interval(timestamp){
		tPipe.x = pipe.x;
		bPipe.x = pipe.x;
		pipe.el.style.left = `${pipe.x}dvw`;
		bird.el.style.top = `${bird.y}dvh`;
		pipe.x -= 1;
		if(bird.up && bird.y > 0){
			bird.y -= 1;
		}
		if(!bird.up && bird.y <= 93){
			bird.y += 0.8;
		}
		if(pipe.x <= -pipe.w){
			pipe.x = 100;
			setPipe();
		}
		if(collision(bird, tPipe) || collision(bird, bPipe) || bird.y >= 95) return;
		rAF = requestAnimationFrame(interval);
	}
	rAF = requestAnimationFrame(interval);
}

start();