// IDLE state switcher — MIT, JHALLU / Nephop Records
(function(){
  var stage=document.querySelector('.idle-stage'); if(!stage) return;
  var states=['idle','wave','rap','sleep'], i=0;
  stage.addEventListener('click',function(){
    i=(i+1)%states.length; stage.dataset.state=states[i];
  });
  window.IDLE={setState:function(s){ if(states.indexOf(s)>-1) stage.dataset.state=s; }};
})();
