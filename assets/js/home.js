document.addEventListener('DOMContentLoaded', () => {
  const cmd = 'whoami';
  const bio = 'I am Muaaz Ahmed, an offensive security engineer working in red teaming and malware development.';
  const motto = 'Whatever I learn while taking systems apart...';
  const cmdOut = document.getElementById('who-command');
  const bioOut = document.getElementById('who-output');
  const mottoOut = document.getElementById('motto-output');
  const cursor = document.getElementById('cursor-one');
  let a = 0, b = 0, m = 0;
  function typeCmd(){ cmdOut.textContent=cmd.slice(0,++a); a<cmd.length ? setTimeout(typeCmd,100) : setTimeout(typeBio,350); }
  function typeBio(){ bioOut.textContent=bio.slice(0,++b); b<bio.length ? setTimeout(typeBio,25) : setTimeout(typeMotto,350); }
  function typeMotto(){ mottoOut.textContent=motto.slice(0,++m); if(m<motto.length) return setTimeout(typeMotto,38); cursor.style.display='none'; }
  typeCmd();

  const ran = new Set();
  function runSection(id){
    const section=document.querySelector(id); if(!section || ran.has(id) || !section.dataset.command) return;
    ran.add(id); const text=section.dataset.command, out=section.querySelector('.typed-command'), result=section.querySelector('.command-result'), sectionCursor=section.querySelector('.section-cursor'); let n=0;
    function tick(){ out.textContent=text.slice(0,++n); if(n<text.length) return setTimeout(tick,55); setTimeout(()=>{result.classList.add('shown');sectionCursor.classList.add('done')},2000); }
    tick();
  }
  document.querySelectorAll('.sidebar nav a, .home-tree a').forEach(link=>link.addEventListener('click',()=>setTimeout(()=>runSection(new URL(link.href).hash),350)));
  if(location.hash) runSection(location.hash);
});
