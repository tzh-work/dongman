function gradientImg(color,size){
  size=size||200;
  var c=color||'#7c5cfc';
  var darker=adjustColor(c,40);
  var svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+Math.round(size*4/3)+'"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="'+c+'"/><stop offset="100%" stop-color="'+darker+'"/></linearGradient></defs><rect width="100%" height="100%" fill="url(%23g)"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="'+Math.round(size*0.18)+'" font-family="sans-serif" font-weight="bold">ANIME</text><text x="50%" y="65%" dominant-baseline="middle" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-size="'+Math.round(size*0.09)+'" font-family="sans-serif">'+size+'x'+Math.round(size*4/3)+'</text></svg>';
  return 'data:image/svg+xml,'+encodeURIComponent(svg);
}
function adjustColor(hex,amount){
  var r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  r=Math.min(255,r+amount);g=Math.min(255,g+amount);b=Math.min(255,b+amount);
  return '#'+[r,g,b].map(function(x){return x.toString(16).padStart(2,'0')}).join('');
}

var animeData={
  hot:[
    {title:"孤独摇滚！",tags:["音乐","日常","搞笑"],rating:"9.6",ep:"全12集",color:"#e74c3c"},
    {title:"间谍过家家",tags:["喜剧","动作","家庭"],rating:"9.5",ep:"第二季",color:"#e91e63"},
    {title:"我的英雄学院",tags:["热血","超能力","校园"],rating:"9.3",ep:"全6季",color:"#4caf50"},
    {title:"鬼灭之刃",tags:["动作","奇幻","历史"],rating:"9.8",ep:"全44集",color:"#ff5722"},
    {title:"排球少年！！",tags:["运动","热血","校园"],rating:"9.7",ep:"全85集",color:"#ff9800"},
    {title:"葬送的芙莉莲",tags:["奇幻","冒险","治愈"],rating:"9.6",ep:"全28集",color:"#9c27b0"},
    {title:"蓝色监狱",tags:["运动","热血","竞技"],rating:"9.2",ep:"第二季",color:"#2196f3"},
    {title:"药屋少女的呢喃",tags:["推理","古风","恋爱"],rating:"9.5",ep:"全24集",color:"#00bcd4"},
    {title:"迷宫饭",tags:["冒险","美食","奇幻"],rating:"9.4",ep:"全24集",color:"#8bc34a"},
    {title:"肌肉魔法使",tags:["喜剧","魔法","热血"],rating:"9.0",ep:"全12集",color:"#ffc107"}
  ],
  classics:[
    {title:"钢之炼金术师FA",tags:["冒险","奇幻","经典"],rating:"9.9",ep:"全64集",color:"#f44336"},
    {title:"死神",tags:["动作","奇幻","热血"],rating:"9.4",ep:"全366集",color:"#3f51b5"},
    {title:"海贼王",tags:["冒险","热血","搞笑"],rating:"9.5",ep:"连载中",color:"#ff5722"},
    {title:"火影忍者",tags:["动作","热血","忍者"],rating:"9.3",ep:"全220集",color:"#ff6f00"},
    {title:"名侦探柯南",tags:["推理","悬疑","犯罪"],rating:"9.1",ep:"连载中",color:"#1e88e5"},
    {title:"新世纪福音战士",tags:["科幻","机战","经典"],rating:"9.6",ep:"全26集",color:"#7b1fa2"},
    {title:"CLANNAD",tags:["恋爱","催泪","日常"],rating:"9.7",ep:"全47集",color:"#ec407a"},
    {title:"银魂",tags:["喜剧","动作","穿越"],rating:"9.5",ep:"全367集",color:"#607d8b"},
    {title:"未闻花名",tags:["催泪","友情","青春"],rating:"9.4",ep:"全11集",color:"#42a5f5"},
    {title:"全职猎人",tags:["冒险","热血","奇幻"],rating:"9.6",ep:"全148集",color:"#66bb6a"}
  ]
};

var scheduleData=[
  {title:"我推的孩子 第二季",day:"周一",time:"22:00",color:"#e91e63"},
  {title:"刀剑神域 进游篇",day:"周二",time:"23:30",color:"#2196f3"},
  {title:"咒术回战 第三季",day:"周三",time:"22:30",color:"#9c27b0"},
  {title:"一拳超人 第四季",day:"周四",time:"22:00",color:"#ffc107"},
  {title:"蓝色监狱 第二季",day:"周五",time:"23:00",color:"#00bcd4"},
  {title:"精灵宝可梦 新作",day:"周六",time:"18:00",color:"#4caf50"},
  {title:"哆啦A梦",day:"周日",time:"19:00",color:"#ff5722"}
];

var rankingData=[
  {title:"进击的巨人：最终季",score:9.9,episodes:"全87集",views:"5.2亿"},
  {title:"鬼灭之刃：无限城篇",score:9.8,episodes:"全44集",views:"4.8亿"},
  {title:"咒术回战：涩谷事变",score:9.7,episodes:"全47集",views:"3.9亿"},
  {title:"葬送的芙莉莲",score:9.6,episodes:"全28集",views:"3.5亿"},
  {title:"排球少年！！垃圾场决战",score:9.6,episodes:"剧场版",views:"3.2亿"},
  {title:"孤独摇滚！",score:9.6,episodes:"全12集",views:"2.9亿"},
  {title:"药屋少女的呢喃",score:9.5,episodes:"全24集",views:"2.7亿"},
  {title:"间谍过家家 第二季",score:9.5,episodes:"全12集",views:"2.5亿"},
  {title:"蓝色监狱",score:9.2,episodes:"全24集",views:"2.3亿"},
  {title:"迷宫饭",score:9.4,episodes:"全24集",views:"2.1亿"}
];

function renderCards(containerId,data){
  var container=document.getElementById(containerId);
  var html='';
  for(var i=0;i<data.length;i++){
    var item=data[i];
    var tagsHtml='';
    for(var j=0;j<item.tags.length;j++){
      tagsHtml+='<span class="tag">'+item.tags[j]+'</span>';
    }
    html+='<div class="video-card" onclick="openModal(\''+item.title+'\',\''+item.tags.join(' / ')+' | 更新至 '+item.ep+' | 评分 '+item.rating+'/10')">';
    html+='<div class="card-cover">';
    html+='<img src="'+gradientImg(item.color)+'" alt="'+item.title+'" loading="lazy">';
    html+='<span class="card-rating">⭐ '+item.rating+'</span>';
    html+='<span class="card-ep">'+item.ep+'</span>';
    html+='<div class="card-play">▶</div>';
    html+='</div>';
    html+='<div class="card-info">';
    html+='<div class="card-title">'+item.title+'</div>';
    html+='<div class="card-tags">'+tagsHtml+'</div>';
    html+='</div></div>';
  }
  container.innerHTML=html;
}

function renderSchedule(){
  var row=document.getElementById('scheduleRow');
  var html='';
  for(var i=0;i<scheduleData.length;i++){
    var item=scheduleData[i];
    html+='<div class="schedule-card" onclick="openModal(\''+item.title+'\',\'播出时间：'+item.day+' '+item.time+'\')">';
    html+='<div class="schedule-cover"><img src="'+gradientImg(item.color,280)+'" alt="'+item.title+'" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>';
    html+='<div class="schedule-info"><div class="schedule-title">'+item.title+'</div><div class="schedule-time">📅 '+item.day+' '+item.time+'</div></div>';
    html+='</div>';
  }
  row.innerHTML=html;
}

function renderRanking(){
  var list=document.getElementById('rankingList');
  var html='';
  for(var i=0;i<rankingData.length;i++){
    var item=rankingData[i];
    var cls='';
    if(i===0)cls='top1';else if(i===1)cls='top2';else if(i===2)cls='top3';
    html+='<div class="rank-item" onclick="openModal(\''+item.title+'\',\'播放量：'+item.views+' | 评分：'+item.score+'/10 | '+item.episodes+'\')">';
    html+='<div class="rank-num '+cls+'">'+(i+1)+'</div>';
    html+='<div class="rank-thumb"><img src="'+gradientImg("#7c5cfc",60)+'" alt="'+item.title+'" loading="lazy"></div>';
    html+='<div class="rank-info"><div class="rank-title">'+item.title+'</div><div class="rank-meta">'+item.episodes+' · '+item.views+'次播放</div></div>';
    html+='<div class="rank-score">'+item.score+'</div></div>';
  }
  list.innerHTML=html;
}

var currentSlide=0,totalSlides=3,carouselInterval;
function goToSlide(n){
  currentSlide=n;
  document.getElementById('carouselTrack').style.transform='translateX(-'+(n*100)+'%)';
  var dots=document.querySelectorAll('.dot');
  for(var i=0;i<dots.length;i++) dots[i].classList.toggle('active',i===n);
}
function nextSlide(){goToSlide((currentSlide+1)%totalSlides);resetCarousel();}
function prevSlide(){goToSlide((currentSlide-1+totalSlides)%totalSlides);resetCarousel();}
function resetCarousel(){clearInterval(carouselInterval);carouselInterval=setInterval(nextSlide,5000);}
document.getElementById('carouselDots').addEventListener('click',function(e){
  if(e.target.classList.contains('dot')){goToSlide(parseInt(e.target.dataset.index));resetCarousel();}
});
carouselInterval=setInterval(nextSlide,5000);

function openModal(title,desc){
  document.getElementById('modalTitle').textContent=title;
  document.getElementById('modalDesc').textContent=desc;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow='';
}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});

function doSearch(){
  var q=document.getElementById('searchInput').value.trim();
  if(!q)return;
  alert('\uD83D\uDD0D 搜索：\"'+q+'\"\n\n（演示功能 - 实际项目中可接入搜索API）');
}
document.getElementById('searchInput').addEventListener('keydown',function(e){if(e.key==='Enter')doSearch();});

document.querySelectorAll('.tab-bar,.tab-group,.rank-tabs').forEach(function(bar){
  bar.addEventListener('click',function(e){
    if(e.target.classList.contains('tab-btn')||e.target.classList.contains('rank-tab')){
      var btns=bar.querySelectorAll('.tab-btn,.rank-tab');
      for(var i=0;i<btns.length;i++) btns[i].classList.remove('active');
      e.target.classList.add('active');
    }
  });
});

var navbar=document.getElementById('navbar'),backTop=document.getElementById('backTop');
window.addEventListener('scroll',function(){
  navbar.classList.toggle('scrolled',window.scrollY>50);
  backTop.classList.toggle('show',window.scrollY>400);
  var sections=['home','hot','new','ranking','classics'],current='';
  for(var i=0;i<sections.length;i++){
    var el=document.getElementById(sections[i]);
    if(el&&window.scrollY>=el.offsetTop-200)current=sections[i];
  }
  var links=document.querySelectorAll('.nav-links a');
  for(var j=0;j<links.length;j++){
    links[j].classList.toggle('active',links[j].getAttribute('href')==='#'+current);
  }
});

// Particles
(function(){
  var canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');
  var w,h,particles=[];
  function resize(){w=canvas.width=window.innerWidth;h=canvas.height=window.innerHeight;}
  resize();window.addEventListener('resize',resize);
  function P(){this.reset();}
  P.prototype.reset=function(){this.x=Math.random()*w;this.y=Math.random()*h;this.r=Math.random()*2+.5;this.vx=(Math.random()-.5)*.3;this.vy=(Math.random()-.5)*.3;this.alpha=Math.random()*.5+.1;};
  P.prototype.update=function(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>w)this.vx*=-1;if(this.y<0||this.y>h)this.vy*=-1;};
  P.prototype.draw=function(){ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fillStyle='rgba(124,92,252,'+this.alpha+')';ctx.fill();};
  for(var i=0;i<60;i++)particles.push(new P());
  function animate(){
    ctx.clearRect(0,0,w,h);
    for(var j=0;j<particles.length;j++){particles[j].update();particles[j].draw();}
    for(var a=0;a<particles.length;a++){
      for(var b=a+1;b<particles.length;b++){
        var dx=particles[a].x-particles[b].x,dy=particles[a].y-particles[b].y,dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<120){ctx.beginPath();ctx.moveTo(particles[a].x,particles[a].y);ctx.lineTo(particles[b].x,particles[b].y);ctx.strokeStyle='rgba(124,92,252,'+(0.1*(1-dist/120))+')';ctx.stroke();}
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
})();

renderCards('hotGrid',animeData.hot);
renderCards('classicGrid',animeData.classics);
renderSchedule();
renderRanking();
