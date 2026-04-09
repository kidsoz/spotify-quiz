const CLIENT_ID = 'ead045ff3e424946b8355b841fbf4881';
const REDIRECT_URI = https://kidsoz.github.io/spotify-quiz/redirect.html + '/redirect.html';
const SCOPES = 'playlist-read-private playlist-read-collaborative';

const loginBtn=document.getElementById('loginBtn');
const question=document.getElementById('question');
const player=document.getElementById('player');
const options=document.getElementById('options');
const nextBtn=document.getElementById('nextBtn');
const result=document.getElementById('result');

let tracks=[];let index=0;let score=0;

loginBtn.onclick=()=>{
 const url=`https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}&response_type=token`;
 window.location.href=url;
};

const token=localStorage.getItem('spotify_access_token');
if(token){loginBtn.classList.add('hidden');loadPlaylist();}

async function loadPlaylist(){
 const playlistId='37i9dQZF1DXcBWIGoYBM5M';
 const res=await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/tracks`,{headers:{Authorization:`Bearer ${token}`}});
 const data=await res.json();
 tracks=data.items.map(i=>i.track).filter(t=>t.preview_url).slice(0,10);
 loadQuestion();
}

function loadQuestion(){
 const track=tracks[index];
 question.classList.remove('hidden');player.classList.remove('hidden');nextBtn.classList.add('hidden');
 question.textContent='Vilken låt är detta?';
 player.src=track.preview_url;
 const opts=shuffle([track.name,fake(track),fake(track)]);
 options.innerHTML='';result.innerHTML='';
 opts.forEach(opt=>{
  const btn=document.createElement('button');btn.textContent=opt;
  btn.onclick=()=>{
   if(opt===track.name){btn.classList.add('correct');result.textContent='✅ Rätt!';score++;}
   else{btn.classList.add('wrong');result.textContent='❌ Fel!';}
   disableAll();nextBtn.classList.remove('hidden');
  };
  options.appendChild(btn);
 });
}

nextBtn.onclick=()=>{index++;if(index<tracks.length)loadQuestion();else showFinal();};

function showFinal(){question.textContent='Klart!';player.classList.add('hidden');options.innerHTML='';result.innerHTML=`<h2>Du fick ${score}/${tracks.length} rätt 🎉</h2>`;nextBtn.classList.add('hidden');}
function disableAll(){options.querySelectorAll('button').forEach(b=>b.disabled=true);} 
function shuffle(arr){return arr.sort(()=>Math.random()-0.5);} 
function fake(track){return track.name.split(' ').reverse().join(' ');}
