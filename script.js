function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

var k = 1;var collDir = "";
window.onload = async function() {
	if (!localStorage.pacScore) {
		localStorage.pacScore = 0;
	}
	if (!localStorage.pacSpeed) {
		localStorage.pacSpeed = 3;
	}
	var pacSpeed = Number(localStorage.pacSpeed);

	var bgImg = document.getElementById('bgImg');
	var startBtn = document.getElementById('start');
	var replayBtn = document.getElementById('replay');
	var introBox = document.getElementById('introBox');
	var playBox = document.getElementById('playBox');
	var notifyBox = document.getElementById('notifyBox');
	var notifyText = document.getElementById('notifyText');
	var notifyScore = document.getElementById('notifyScore');
	var notifyHighScore = document.getElementById('notifyHighScore');
	var score = document.getElementById('score');
	var lives = document.getElementById('lives');
	var pacImgs = document.getElementsByClassName('pacImg');
	var ghostImg1 = document.getElementById('g1');
	var ghostImg2 = document.getElementById('g2');
	var ghostImg3 = document.getElementById('g3');
	var ghostImg4 = document.getElementById('g4');
	var ghostImg5 = document.getElementById('g5');
	var ghostImg6 = document.getElementById('g6');
	var lifeImg = document.getElementById('life');
	var cnv = document.getElementById('cnv');
	var cnv2 = document.getElementById('cnv2');

	var ctx = cnv.getContext('2d');
	var ctx2 = cnv2.getContext('2d');
	var deg = Math.PI/180;
	var upReq, downReq, leftReq, rightReq;
	var allBarriers = [];
	var g1timeOut, g2timeOut, g3timeOut, g4timeOut, lifeTimeOut;
	var dbt = [];

	var dots = [[43,37]];
	var dotObjArr = [];
	var dotStr = '11r,4d,11l,3u,6d,5r,6u,3d,20r,4u,11l,4d,6r,3u,3d,5r,3d,5l,2u,20d,3r,3u,2r,3u,11l,3d,6r,3d,5r,3d,25l,3u,2r,3u,2l,3u,11r,3d,6l,3d,2l,2r,21u,3r,3d,3r,3l,3u,9r,3d,3l,3r,3u,3r,18d,12l,3d,3r,3d,3r,3u,3r,2u';
	var dotArr = dotStr.split(',');
	var specialDots = [];

	var dotObj1 = new circComp(43,37,3,0,360,'white',2);
	dotObjArr.push(dotObj1);
	var dotX = 43, dotY = 37;
	for (var a in dotArr){
		var no = parseInt(dotArr[a]);
		var dir = dotArr[a][dotArr[a].length-1];

		for(i = 1; i <= no; i++){
			if (dir == 'u') {
				dotY -= 18.7;
			}
			else if (dir == 'd'){
				dotY += 18.7;
			}
			else if (dir == 'l'){
				dotX -= 20.6;
			}
			else{
				dotX += 20.6;
			}

			var dotPos = [dotX,dotY];
			var sameDot = false;
			for(var b in dots){
				let x = dots[b][0];
				let y = dots[b][1];
				let dist = Math.sqrt(Math.pow(x-dotX,2)+Math.pow(y-dotY,2));
				if (dist <= 6) {
					sameDot = true;
					break;
				}
			}
			if (!sameDot) {
				var dotObj;
				if (Math.abs(560-dotX) <= 3 && Math.abs(75-dotY) <= 3 ||
					Math.abs(45-dotX) <= 3 && Math.abs(75-dotY) <= 3 ||
					Math.abs(45-dotX) <= 3 && Math.abs(450-dotY) <= 3 ||
					Math.abs(560-dotX) <= 3 && Math.abs(450-dotY) <= 3) {
						dotObj = new circComp(dotX,dotY,10,0,360,'white',2);
						specialDots.push(dotObj);
				}
				else{
					dotObj = new circComp(dotX,dotY,3,0,360,'white',2);
				}
				dots.push(dotPos);
				dotObjArr.push(dotObj);
			}
		}
	}

	ctx.drawImage(cnv2,0,0);
	
	{
		ctx.fillStyle = "red";
	
		allBarriers.push(new rectComponent(61,56,66,37,"red"));
		allBarriers.push(new rectComponent(167,56,84,37,"red"));
		allBarriers.push(new rectComponent(289,22,22,71,"red"));
		allBarriers.push(new rectComponent(351,56,84,37,"red"));
		allBarriers.push(new rectComponent(475,56,66,37,"red"));
		allBarriers.push(new rectComponent(475,130,66,19,"red"));
		allBarriers.push(new rectComponent(230,130,143,19,"red"));
		allBarriers.push(new rectComponent(61,130,66,19,"red"));
		allBarriers.push(new rectComponent(289,149,22,58,"red"));
		allBarriers.push(new rectComponent(414,130,20,132,"red"));
		allBarriers.push(new rectComponent(350,188,64,19,"red"));
		allBarriers.push(new rectComponent(187,188,64,19,"red"));
		allBarriers.push(new rectComponent(167,130,20,132,"red"));
		allBarriers.push(new rectComponent(7,5,586,17,"red"));
		allBarriers.push(new rectComponent(7,21,17,179,"red"));
		allBarriers.push(new rectComponent(0,184,121,80,"red"));
		allBarriers.push(new rectComponent(0,296,121,80,"red"));
		allBarriers.push(new rectComponent(7,375,17,220,"red"));
		allBarriers.push(new rectComponent(23,470,38,20,"red"));
		allBarriers.push(new rectComponent(23,578,570,17,"red"));
		allBarriers.push(new rectComponent(576,360,17,235,"red"));
		allBarriers.push(new rectComponent(539,470,38,20,"red"));
		allBarriers.push(new rectComponent(472,296,131,80,"red"));
		allBarriers.push(new rectComponent(472,184,131,80,"red"));
		allBarriers.push(new rectComponent(576,5,17,180,"red"));
		allBarriers.push(new rectComponent(230,243,143,75,"red"));
		allBarriers.push(new rectComponent(167,300,20,76,"red"));
		allBarriers.push(new rectComponent(414,300,20,76,"red"));
		allBarriers.push(new rectComponent(231,357,142,18,"red"));
		allBarriers.push(new rectComponent(289,375,22,58,"red"));
		allBarriers.push(new rectComponent(63,413,64,20,"red"));
		allBarriers.push(new rectComponent(106,432,21,58,"red"));
		allBarriers.push(new rectComponent(167,413,84,20,"red"));
		allBarriers.push(new rectComponent(350,413,84,20,"red"));
		allBarriers.push(new rectComponent(475,413,65,20,"red"));
		allBarriers.push(new rectComponent(475,432,21,58,"red"));
		allBarriers.push(new rectComponent(61,527,189,19,"red"));
		allBarriers.push(new rectComponent(231,470,142,19,"red"));
		allBarriers.push(new rectComponent(351,527,189,19,"red"));
		allBarriers.push(new rectComponent(166,470,21,58,"red"));
		allBarriers.push(new rectComponent(289,488,22,58,"red"));
		allBarriers.push(new rectComponent(414,470,21,58,"red"));
	}	

	var ghosts = [], g1Dir = '', g2Dir = '';
	ghosts.push(new ghostComp(255,290,12,0,360,"red","g1",ghostImg1));
	ghosts.push(new ghostComp(285,290,12,0,360,"orange","g2",ghostImg2));
	ghosts.push(new ghostComp(315,290,12,0,360,"pink","g3",ghostImg3));
	ghosts.push(new ghostComp(345,290,12,0,360,"cyan","g4",ghostImg4));

	var pac = new circComp(300,340,12,180+45,90+45,"yellow");

	function notify(text){
		notifyText.innerHTML = text;
		notifyScore.innerHTML = pac.score;
		notifyHighScore.innerHTML = localStorage.pacScore;
		notifyBox.classList.remove('hidden');

		replayBtn.addEventListener('click',function(){
			location.reload();
		});
	}

	function rectComponent(x,y,w,h,color){
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.color = color;
		ctx.beginPath();
		ctx.fillStyle = color;
		ctx.fillRect(x,y,w,h);
		ctx.clearRect(x,y,w,h);
	}

	function ghostComp(X,Y,R,Sa,Ea,color,ID,Img){
		var self = this;
		this.initX = X;
		this.initY = Y;
		this.x = X;
		this.y = Y;
		this.r = R;
		this.sa = Sa;
		this.ea = Ea;
		this.color = color;
		this.img = Img;
		this.id = ID;
		this.gs = 0;
		this.dir = null;
		this.upReq = null;
		this.downReq = null;
		this.leftReq = null;
		this.rightReq = null;
		this.blueMode= false;
		this.gCollDirs = '';
		this.gPrevCollDirs = '';

		ctx.drawImage(this.img,this.x-this.r,this.y-this.r);

		this.moveUp = function(){
			ctx.clearRect(this.x-this.r,this.y-this.r,2*this.r+1,2*this.r+1);
			this.y -= this.gs;
			ctx.drawImage(cnv2,0,0);
			redraw(self,this.id);
			this.dir = 'u';

			var dist = Math.sqrt(Math.pow(this.x-pac.x,2)+Math.pow(this.y-pac.y,2));
			if (dist <= pac.r + this.r){
				if (!this.blueMode) {
					gameOver();
					return;
				}
				else{
					delBlueMode(self);
					return;
				}
				
			}

			this.gPrevCollDirs = this.gCollDirs ,this.gCollDirs = "";
			if (ghostCollision(self) && this.gCollDirs.match('u')) {
				window.cancelAnimationFrame(this.upReq);
			}
			if (this.gPrevCollDirs != this.gCollDirs) {
				window.cancelAnimationFrame(this.upReq);
				moveGhost(self);
			}
			else{
				this.upReq = window.requestAnimationFrame(this.moveUp.bind(this));
			}
		}

		this.moveDown = function(){
			ctx.clearRect(this.x-this.r,this.y-this.r,2*this.r+1,2*this.r+1);
			this.y += this.gs;
			ctx.drawImage(cnv2,0,0);
			redraw(self,this.id);
			this.dir = 'd';

			var dist = Math.sqrt(Math.pow(this.x-pac.x,2)+Math.pow(this.y-pac.y,2));
			if (dist <= pac.r + this.r){
				if (!this.blueMode) {
					gameOver();
					return;
				}
				else{
					delBlueMode(self);
					return;
				}
			}
			
			this.gPrevCollDirs = this.gCollDirs ,this.gCollDirs = "";
			if (ghostCollision(self) && this.gCollDirs.match('d')) {
				window.cancelAnimationFrame(this.downReq);
			}
			if (this.gPrevCollDirs != this.gCollDirs) {
				window.cancelAnimationFrame(this.downReq);
				moveGhost(self);
			}
			else{
				this.downReq = window.requestAnimationFrame(this.moveDown.bind(this));
			}
		}

		this.moveLeft = function(){
			ctx.clearRect(this.x-this.r,this.y-this.r,2*this.r+1,2*this.r+1);
			this.x -= this.gs;
			ctx.drawImage(cnv2,0,0);
			redraw(self,this.id);
			this.dir = 'l';

			var dist = Math.sqrt(Math.pow(this.x-pac.x,2)+Math.pow(this.y-pac.y,2));
			if (dist <= pac.r + this.r){
				if (!this.blueMode) {
					gameOver();
					return;
				}
				else{
					delBlueMode(self);
					return;
				}
			}
			
			this.gPrevCollDirs = this.gCollDirs ,this.gCollDirs = "";
			if (ghostCollision(self) && this.gCollDirs.match('l')) {
				window.cancelAnimationFrame(this.leftReq);
			}
			if (this.gPrevCollDirs != this.gCollDirs) {
				window.cancelAnimationFrame(this.leftReq);
				moveGhost(self);
			}
			else{
				this.leftReq = window.requestAnimationFrame(this.moveLeft.bind(this));
			}
		}

		this.moveRight = function(){
			ctx.clearRect(this.x-this.r,this.y-this.r,2*this.r+1,2*this.r+1);
			this.x += this.gs;
			ctx.drawImage(cnv2,0,0);
			redraw(self,this.id);
			this.dir = 'r';

			var dist = Math.sqrt(Math.pow(this.x-pac.x,2)+Math.pow(this.y-pac.y,2));
			if (dist <= pac.r + this.r){
				if (!this.blueMode) {
					gameOver();
					return;
				}
				else{
					delBlueMode(self);
					return;
				}
			}
			
			this.gPrevCollDirs = this.gCollDirs ,this.gCollDirs = "";
			if (ghostCollision(self) && this.gCollDirs.match('r')) {
				window.cancelAnimationFrame(this.rightReq);
			}
			if (this.gPrevCollDirs != this.gCollDirs) {
				window.cancelAnimationFrame(this.rightReq);
				moveGhost(self);
			}
			else{
				this.rightReq = window.requestAnimationFrame(this.moveRight.bind(this));
			}
		}
	}

	function moveGhost(ghost){
			ghost.gCollDirs = '';
			ghostCollision(ghost);
			var noWay = ghost.gCollDirs;
			switch(ghost.dir){
				case 'u':
				noWay += 'd';
				break;
				case 'd':
				noWay += 'u';
				break;
				case 'l':
				noWay += 'r';
				break;
				case 'r':
				noWay += 'l';
			}

			let arr = ['u','d','l','r'], paths = [];
			for(let j in arr){
				if (!noWay.match(arr[j])) {
					paths.push(arr[j]); 
				}
			}
			g1dir = Math.floor(Math.random()*(paths.length));
			g1Dir = paths[g1dir];
			
			switch(g1Dir){
				case 'u':
				ghost.moveUp();
				break;

				case 'd':
				ghost.moveDown();
				break;

				case 'l':
				ghost.moveLeft();
				break;

				case 'r':
				ghost.moveRight();
				break;
			}
	}

	function lifeIcon(X,Y,R,ID,Img){
		var self = this;
		this.initX = X;
		this.initY = Y;
		this.x = X;
		this.y = Y;
		this.r = R;
		this.img = Img;
		this.id = ID;

		ctx2.drawImage(this.img,this.x-this.r,this.y-this.r);
	}

	function cancelAllAnim(){
		try{
			window.cancelAnimationFrame(upReq);
			window.cancelAnimationFrame(downReq);
			window.cancelAnimationFrame(leftReq);
			window.cancelAnimationFrame(rightReq);
		}
		catch(e){}
	}

	function startGhosts(){
		let gs = pacSpeed - 0.5;
		var min = 1000*60;
		var randTime = Math.floor(Math.random() * (2.5*min - 2*min + 1) + 2*min);
		lifeTimeOut = setTimeout(function(){
			var lifeObj = new lifeIcon(300,340,12,"life",lifeImg);
			dots.push([300,340]);
			dotObjArr.push(lifeObj);
		},randTime);

		g1timeOut = setTimeout(function(){
			ghosts[0].gs = gs;
		},2000);
		g2timeOut = setTimeout(function(){
			ghosts[1].gs = gs;
		},4000);
		g3timeOut = setTimeout(function(){
			ghosts[2].gs = gs;
		},6000);
		g4timeOut = setTimeout(function(){
			ghosts[3].gs = gs;
		},8000);
	}


	function ghostCollision(obj){
		var val = false;
		obj.gCollDirs = "";
		for(var i = 0; i < allBarriers.length; i++){
			if (obj.gCollDirs.length >= 2) {
				break;
			}
			var xMin = allBarriers[i].x+2;
			var xMax = allBarriers[i].x + allBarriers[i].w-2;
			var yMin = allBarriers[i].y+2;
			var yMax = allBarriers[i].y + allBarriers[i].h-2;
			var pos = {};

			if(obj.x < xMin)
				pos.x = xMin;
			else if(obj.x > xMax)
				pos.x = xMax;
			else
				pos.x = obj.x;

			if(obj.y < yMin)
				pos.y = yMin;
			else if(obj.y > yMax)
				pos.y = yMax;
			else
				pos.y = obj.y;

			var dist = Math.sqrt(Math.pow(pos.x-obj.x,2)+Math.pow(pos.y-obj.y,2));
			if (dist <= obj.r) {
				val = true;
				if(obj.x < xMin)
					obj.gCollDirs += 'r';
				else if(obj.x > xMax)
					obj.gCollDirs += 'l';

				if(obj.y < yMin)
					obj.gCollDirs += 'd';
				else if(obj.y > yMax)
					obj.gCollDirs += 'u';
			}
		}
		return val;
	}

	function collision(){
		var val = false;
		collDir = "";
		for(var i = 0; i < allBarriers.length; i++){
			if (collDir.length >= 2) {
				break;
			}
			var xMin = allBarriers[i].x;
			var xMax = allBarriers[i].x + allBarriers[i].w;
			var yMin = allBarriers[i].y;
			var yMax = allBarriers[i].y + allBarriers[i].h;
			var pos = {};

			if(pac.x < xMin)
				pos.x = xMin;
			else if(pac.x > xMax)
				pos.x = xMax;
			else
				pos.x = pac.x;

			if(pac.y < yMin)
				pos.y = yMin;
			else if(pac.y > yMax)
				pos.y = yMax;
			else
				pos.y = pac.y;

			var dist = Math.sqrt(Math.pow(pos.x-pac.x,2)+Math.pow(pos.y-pac.y,2));
			if (dist <= pac.r) {
				if(pac.x < xMin)
					collDir += 'r';
				else if(pac.x > xMax)
					collDir += 'l';

				if(pac.y < yMin)
					collDir += 'd';
				else if(pac.y > yMax)
					collDir += 'u';

				try{
					if (collDir.match('l')) {
						window.cancelAnimationFrame(leftReq);
					}
					if (collDir.match('u')) {
						window.cancelAnimationFrame(upReq);
					}
					if (collDir.match('r')) {
						window.cancelAnimationFrame(rightReq);
					}
					if (collDir.match('d')) {
						window.cancelAnimationFrame(downReq);
					}
				}
				catch(e){}
				val = true;
			}
		}
		return val;
	}

	function drawArc(x,y,r,sa,ea,color,cnvNo){
		let ctx;
		if(cnvNo == 1){
			ctx = cnv.getContext('2d');
		}
		else{
			ctx = cnv2.getContext('2d');
		}
		ctx.beginPath();
		ctx.strokeStyle = color;
		ctx.fillStyle = color;
		ctx.arc(x,y,r,deg*sa,deg*ea);
		ctx.lineTo(x,y);
		ctx.fill();
	}

	function drawGhost(X,Y,R,Sa,Ea,color){
		this.x = X;
		this.y = Y;
		this.r = R;
		this.sa = Sa;
		this.ea = Ea;
		this.color = color;
		this.dir = null;

		drawArc(X,Y,R,Sa,Ea,color,1);
	}

	async function delBlueMode(obj){
		window.cancelAnimationFrame(obj.upReq);
		window.cancelAnimationFrame(obj.downReq);
		window.cancelAnimationFrame(obj.leftReq);
		window.cancelAnimationFrame(obj.rightReq);
		await sleep(200);
		ctx.clearRect(obj.x-obj.r,obj.y-obj.r,2*obj.r+1,2*obj.r+1);
		obj.gs = 0;
		ctx.drawImage(cnv2,0,0);
		obj.x = obj.initX;
		obj.y = obj.initY;
		obj.blueMode = false;
		try{
			ctx.drawImage(obj.img,obj.x-obj.r,obj.y-obj.r);
		}
		catch(e){}
		pac.score += 200;
		if (localStorage.pacScore < pac.score) {
			localStorage.pacScore = pac.score;
		}
		score.innerHTML = pac.score;
		moveGhost(obj);
		setTimeout(function(){
			obj.gs = 2;
		},2000);
	}

	async function gameOver(){
		if (pac.score >= 50) 
			pac.score -= 50;
		else 
			pac.score = 0;
		score.innerHTML = pac.score;
		cancelAllAnim();
		var xArr = [ghosts[0].initX,ghosts[1].initX,ghosts[2].initX,ghosts[3].initX];

		if (pacImgs.length > 0) {
			pacImgs[pacImgs.length-1].remove();
			try{
				pacImgs = document.getElementsByClassName('pacImg');
			}
			catch(e){}
		}

		if (dotObjArr[dotObjArr.length-1].id == 'life') {
			let x = dotObjArr[dotObjArr.length-1].x;
			let y = dotObjArr[dotObjArr.length-1].y;
			let r = dotObjArr[dotObjArr.length-1].r;
			dotObjArr.splice(dotObjArr.length-1,1);
			ctx2.clearRect(x-r,y-r,2*r+1,2*r+1);
			ctx.clearRect(x-r,y-r,2*r+1,2*r+1);
		}

		for(let i in ghosts){
			let g = ghosts[i];
			window.cancelAnimationFrame(g.upReq);
			window.cancelAnimationFrame(g.downReq);
			window.cancelAnimationFrame(g.leftReq);
			window.cancelAnimationFrame(g.rightReq);

			clearTimeout(g1timeOut);
			clearTimeout(g2timeOut);
			clearTimeout(g3timeOut);
			clearTimeout(g4timeOut);
			clearTimeout(lifeTimeOut);
		}
		await sleep(1000);
		for(let i in ghosts){
			var no = i+1;
			ctx.clearRect(ghosts[i].x-ghosts[i].r,ghosts[i].y-ghosts[i].r,2*ghosts[i].r+1,2*ghosts[i].r+1);
			ghosts[i].x = xArr[i];
			ghosts[i].y = 290;
			ctx.drawImage(ghosts[i].img,ghosts[i].x-ghosts[i].r,ghosts[i].y-ghosts[i].r);
			ghosts[i].gs = 0;
			moveGhost(ghosts[i]);
		}

		if (pac.lives > 0) {
			pac.lives--;
			ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
			pac.x = 300;
			pac.y = 340;
			drawArc(pac.x,pac.y,pac.r,180+45,90+45,'yellow',1);
			startGhosts();
		}
		else{
			notify('Game Over!')
		}
	}

	function delDot(){
		for(let i in dotObjArr){
			var dot = dotObjArr[i];
			var dist = Math.sqrt(Math.pow(dot.x-pac.x,2)+Math.pow(dot.y-pac.y,2));
			if (dist <= pac.r+dot.r+1) {
				ctx2.clearRect(dot.x-dot.r-2,dot.y-dot.r-2,2*dot.r+4,2*dot.r+4);
				ctx.clearRect(dot.x-dot.r-2,dot.y-dot.r-2,2*dot.r+4,2*dot.r+4);
				dotObjArr.splice(i, 1);

				if (dotObjArr.length == 0) {
					notify('You Win!');
				}

				if (dot.id == 'life') {
					pac.lives++;
					var newLife = document.createElement('img');
					newLife.src = 'pacman.png';
					newLife.classList.add('pacImg');
					lives.append(newLife);
					pacImgs = document.getElementsByClassName('pacImg');

					pac.score += 10;
					if (localStorage.pacScore < pac.score) {
						localStorage.pacScore = pac.score;
					}
					score.innerHTML = pac.score;
					break;
				}

				var specialDot = false;
				for (let k = 0; k < specialDots.length; k++) {
					if (dot == specialDots[k]) {
						specialDot = true;
						pac.score += 15;
						if (localStorage.pacScore < pac.score) {
							localStorage.pacScore = pac.score;
						}
						score.innerHTML = pac.score;
						specialDots.splice(k,1);
						clearTimeout(dbt[0]);
						clearTimeout(dbt[1]);
						clearTimeout(dbt[2]);
						clearTimeout(dbt[3]);

						for(let a in ghosts){
							ghosts[a].blueMode = true;
							dbt[a] = setTimeout(function(){
								ghosts[a].blueMode = false;
							},10000);
						}
						break;
					}
				}
				if (!specialDot) {
					pac.score += 5;
					if (localStorage.pacScore < pac.score) {
						localStorage.pacScore = pac.score;
					}
					score.innerHTML = pac.score;
				}
				break;
			}
		}
		for(let a in ghosts){
			var g = ghosts[a];
			var dist = Math.sqrt(Math.pow(g.x-pac.x,2)+Math.pow(g.y-pac.y,2));
			if (dist <= pac.r + g.r) {
				if (!ghosts[a].blueMode) {
					gameOver();
					break;
				}
				else{
					delBlueMode(self);
					break;
				}
			}
		}
	}


	function redraw(obj,name) {
		var ps = pacSpeed, img;
		if (!obj.blueMode) {
			img = obj.img;
		}
		else {
			if (name.match('1') || name.match('3')) {
				img = ghostImg5;
			}
			else{
				img = ghostImg6;
			}
		}
		if (!name) name = 'pac';
		if (name.match('g')) {
			ctx.drawImage(img,obj.x-obj.r,obj.y-obj.r);
			if (obj.x <= 0-obj.r) {
				obj.x = 600-obj.r;
				ctx.drawImage(img,obj.x-obj.r,obj.y-obj.r);
			}
			if (obj.x >= 600+obj.r) {
				obj.x = 0+obj.r;
				ctx.drawImage(img,obj.x-obj.r,obj.y-obj.r);
			}

		}
		else{
			switch(pac.dir){
				case 'u':
				drawArc(pac.x,pac.y-=ps,pac.r,-45,180+45,pac.color,1);
				break;

				case 'd':
				drawArc(pac.x,pac.y+=ps,pac.r,90+45,45,pac.color,1);
				break;

				case 'l':
				drawArc(pac.x-=ps,pac.y,pac.r,180+45,90+45,pac.color,1);
				if (pac.x <= 0-pac.r) {
					pac.x = 600-pac.r;
					drawArc(pac.x,pac.y,pac.r,180+45,90+45,pac.color,1);
				}
				break;

				case 'r':
				drawArc(pac.x+=ps,pac.y,pac.r,45,270+45,pac.color,1);
				if (pac.x >= 600+pac.r) {
					pac.x = 0+pac.r;
					drawArc(pac.x,pac.y,pac.r,45,270+45,pac.color,1);
				}
			}
		}
	}

	function circComp(X,Y,R,Sa,Ea,color,cnvNo){
		if (!cnvNo) cnvNo = 1;
		this.x = X;
		this.y = Y;
		this.r = R;
		this.sa = Sa;
		this.ea = Ea;
		this.self = this;
		this.color = color;
		this.dir = null;
		this.score = 0;
		this.lives = 2;
		this.ps = pacSpeed;

		drawArc(X,Y,R,Sa,Ea,color,cnvNo);

		this.moveUp = function(){
			collision();
			if (!collDir.match('u')) {
				ctx.clearRect(this.x-this.r,this.y-this.r,2*this.r+1,2*this.r+1);
				ctx.drawImage(cnv2,0,0);
				drawArc(this.x,this.y-=this.ps,this.r,-45,180+45,this.color,1);
				upReq = window.requestAnimationFrame(moveup);
				delDot();
				collision();
			}
		}
		this.moveDown = function(){
			collision();
			if (!collDir.match('d')) {
				ctx.clearRect(this.x-this.r,this.y-this.r,2*this.r+1,2*this.r+1);
				ctx.drawImage(cnv2,0,0);
				drawArc(this.x,this.y+=this.ps,this.r,90+45,45,this.color,1);
				downReq = window.requestAnimationFrame(movedown);
				delDot();
				collision();
			}
		}
		this.moveLeft = function(){
			collision();
			if (!collDir.match('l')) {
				ctx.clearRect(this.x-this.r,this.y-this.r,2*this.r+1,2*this.r+1);
				ctx.drawImage(cnv2,0,0);
				drawArc(this.x-=this.ps,this.y,this.r,180+45,90+45,this.color,1);
				if (pac.x <= 0-pac.r) {
					pac.x = 600-pac.r;
					drawArc(pac.x,pac.y,pac.r,180+45,90+45,pac.color,1);
				}
				leftReq = window.requestAnimationFrame(moveleft);
				delDot();
				collision();
			}
		}
		this.moveRight = function(){
			collision();
			if (!collDir.match('r')) {
				ctx.clearRect(this.x-this.r,this.y-this.r,2*this.r+1,2*this.r+1);
				ctx.drawImage(cnv2,0,0);
				drawArc(this.x+=this.ps,this.y,this.r,45,270+45,this.color,1);
				if (pac.x >= 600+pac.r) {
					pac.x = 0+pac.r;
					drawArc(pac.x,pac.y,pac.r,45,270+45,pac.color,1);
				}
				rightReq = window.requestAnimationFrame(moveright);
				delDot();
				collision();
			}
		}
	}

	function moveup(){
		pac.moveUp();
	}
	function movedown(){
		pac.moveDown();
	}

	function moveleft(){
		pac.moveLeft();
	}

	function moveright(){
		pac.moveRight();
	}

	document.addEventListener('keydown',function(e){
		if (e.keyCode == 13) {
			startBtn.click();
		}
		if (!introBox.classList.contains('hidden') && e.ctrlKey) {
			if (pacSpeed == 3){
				localStorage.pacSpeed = 2;
				pacSpeed = 2;
				pac.ps = pacSpeed;
			}
			else{
				localStorage.pacSpeed = 3;
				pacSpeed = 3;
				pac.ps = pacSpeed;
			}
		}

		if (playBox.classList.contains('hidden') || !notifyBox.classList.contains('hidden')) {
			return;
		}

		if (e.keyCode == 37) {
			if (pac.dir == 'l') return;

			collision();
			pac.dir = 'l';
			ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
			drawArc(pac.x-=2,pac.y,pac.r,180+45,90+45,pac.color,1);

			if (collDir.match('l')) {
				ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
				drawArc(pac.x+=2,pac.y,pac.r,180+45,90+45,pac.color,1);
				window.cancelAnimationFrame(leftReq);
			}
			else{
				cancelAllAnim();
				pac.moveLeft();
			}

			
		}
		if (e.keyCode == 38) {
			if (pac.dir == 'u') return;

			collision();
			pac.dir = 'u';
			ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
			drawArc(pac.x,pac.y-=2,pac.r,-45,180+45,pac.color,1);

			if (collDir.match('u')) {
				ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
				drawArc(pac.x,pac.y+=2,pac.r,-45,180+45,pac.color,1);
				window.cancelAnimationFrame(upReq);
			}
			else{
				cancelAllAnim();
				pac.moveUp();
			}
			
		}
		if (e.keyCode == 39) {
			if (pac.dir == 'r') return;

			collision();
			pac.dir = 'r';
			ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
			drawArc(pac.x+=2,pac.y,pac.r,45,270+45,pac.color,1);

			if (collDir.match('r')) {
				ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
				drawArc(pac.x-=2,pac.y,pac.r,45,270+45,pac.color,1);
				window.cancelAnimationFrame(rightReq);
			}
			else{
				cancelAllAnim();
				pac.moveRight();
			}
		}
		if (e.keyCode == 40) {
			if (pac.dir == 'd') return;

			collision();
			pac.dir = 'd';
			ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
			drawArc(pac.x,pac.y+=2,pac.r,90+45,45,pac.color,1);

			if (collDir.match('d')) {
				ctx.clearRect(pac.x-pac.r,pac.y-pac.r,2*pac.r+1,2*pac.r+1);
				drawArc(pac.x,pac.y-=2,pac.r,90+45,45,pac.color,1);
				window.cancelAnimationFrame(downReq);
			}
			else{
				cancelAllAnim();
				pac.moveDown();
			}
		}
	});


	startBtn.onclick = function(){
		introBox.classList.add('hidden');
		playBox.classList.remove('hidden');
		moveGhost(ghosts[0]);
		moveGhost(ghosts[1]);
		moveGhost(ghosts[2]);
		moveGhost(ghosts[3]);
		startGhosts();
	}
};