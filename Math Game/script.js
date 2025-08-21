 const BANK = [
      {q:"1) Nilai √49 adalah…", c:["5","6","7","8"], a:2, e:"√49 = 7 karena 7×7=49."},
      {q:"2) Nilai √(81/9) adalah…", c:["9","3","1","√9"], a:1, e:"81/9 = 9 sehingga √(81/9) = √9 = 3."},
      {q:"3) Sederhanakan √12", c:["2√3","3√2","4√3","√6"], a:0, e:"12 = 4×3, jadi √12 = √4·√3 = 2√3."},
      {q:"4) Sederhanakan √50", c:["5√2","2√5","10","25√2"], a:0, e:"50 = 25×2, jadi √50 = 5√2."},
      {q:"5) Nilai √18 + √8 adalah…", c:["5√2","√26","√26/2","3√2"], a:0, e:"√18=3√2 dan √8=2√2, jumlahnya 5√2."},
      {q:"6) Nilai √27 − √12 adalah…", c:["√3","5√3","2√3","3√2"], a:0, e:"√27=3√3 dan √12=2√3, selisihnya 1√3."},
      {q:"7) Nilai (√5)² adalah…", c:["√10","10","5","√25"], a:2, e:"(√5)² = 5."},
      {q:"8) Nilai √0.25 adalah…", c:["0.2","0.25","0.5","2"], a:2, e:"√0.25 = 0.5."},
      {q:"9) Rasionalkan 1/√2", c:["1/(2√2)","√2/2","2/√2","√2"], a:1, e:"Kalikan atas-bawah √2 → (√2)/(2)."},
      {q:"10) Sederhanakan √32", c:["8√2","4√2","2√8","√16"], a:1, e:"32=16×2 → √32=4√2."},
      {q:"11) Nilai √48 + √27", c:["7√3","4√3","3√3","√75"], a:0, e:"√48=4√3 dan √27=3√3 → 7√3."},
      {q:"12) Nilai √45 / √5", c:["√9","9","3","√5"], a:2, e:"√45/√5 = √(45/5)=√9=3."},
      {q:"13) Nilai √2 · √8", c:["√16","4","2√2","√10"], a:1, e:"√2·√8=√16=4."},
      {q:"14) Nilai (3√3)²", c:["9","27","18","3√3"], a:1, e:"(3√3)² = 9×3 = 27."},
      {q:"15) Nilai √72 − √18", c:["3√2","6√2","3√3","2√3"], a:0, e:"√72=6√2 dan √18=3√2 → selisih 3√2."},
      {q:"16) Nilai √(1/16)", c:["1/8","1/4","4","1/2"], a:1, e:"√(1/16)=1/4."},
      {q:"17) Sederhanakan √200", c:["20√0.5","5√8","10√2","100√2"], a:2, e:"200=100×2 → √200=10√2."},
      {q:"18) Jika x=√3, maka x²+1 = …", c:["3","4","√3+1","2√3"], a:1, e:"x²=3 sehingga x²+1=4."},
      {q:"19) Nilai √(12/27)", c:["2/3","√(4/9)","4/9","√(3/27)"], a:0, e:"12/27=4/9 → √(4/9)=2/3."},
      {q:"20) Nilai √0.09", c:["0.03","0.3","3","0.9"], a:1, e:"√0.09 = 0.3."},
      {q:"21) Nilai √75 + √12", c:["6√3","7√3","5√3","2√3"], a:1, e:"√75=5√3 dan √12=2√3 → 7√3."},
      {q:"22) Nilai √18 / √2", c:["3","√9","3√2","2√3"], a:0, e:"√18/√2=√9=3."},
      {q:"23) Sederhanakan √245", c:["7√5","5√7","√49","√5"], a:0, e:"245=49×5 → √245=7√5."},
      {q:"24) Nilai (√3)²", c:["3","√9","6","9"], a:0, e:"(√3)²=3."},
      {q:"25) Nilai √(8×2)", c:["2√2","4","√16","2√8"], a:1, e:"8×2=16 → √16=4."},
      {q:"26) Rasionalkan 2/√5", c:["(2√5)/5","(√5)/2","(2√5)/10","5/(2√5)"], a:0, e:"Kali √5: 2√5/5."},
      {q:"27) Nilai √121", c:["10","11","12","±11"], a:1, e:"√121 (akar utama) = 11."},
      {q:"28) Nilai √(9/25)", c:["3/25","3/5","9/5","5/3"], a:1, e:"√(9/25)=3/5."},
      {q:"29) Sederhanakan √54", c:["3√6","9√2","6√3","√27"], a:0, e:"54=9×6 → √54=3√6."},
      {q:"30) Nilai ∛27 adalah…", c:["9","3","√27","27"], a:1, e:"Akar pangkat tiga 27 adalah 3."}
    ];

    // ===== State =====
    let order = [...BANK.keys()];
    let idx = 0; // index pada order
    let answers = Array(BANK.length).fill(null); // simpan indeks pilihan user
    let checked = Array(BANK.length).fill(false); // apakah sudah diperiksa (benar/salah ditandai)

    // Timer
    let timerInterval = null;
    let timeLeft = 30;

    let questionRunning = false;
    let btnQStart = null;

    // ===== Elements =====
    const elIntro = document.getElementById('intro');
    const elQuiz = document.getElementById('quiz');
    const elResult = document.getElementById('result');
    const elQText = document.getElementById('qtext');
    const elChoices = document.getElementById('choices');
    const elExplain = document.getElementById('explain');
    const elNext = document.getElementById('next');
    const elPrev = document.getElementById('prev');
    const elSkip = document.getElementById('skip');
    const elBar = document.getElementById('bar');
    const elStatus = document.getElementById('status-text');
    const elFlag = document.getElementById('flag');
    const elTimer = document.getElementById('timer');

    const pillScore = document.getElementById('pill-score');
    const pillProgress = document.getElementById('pill-progress');

    const btnStart = document.getElementById('btn-start');
    const btnShuffle = document.getElementById('btn-shuffle');
    const btnReset = document.getElementById('btn-reset');

    const rTotal = document.getElementById('r-total');
    const rCorrect = document.getElementById('r-correct');
    const rWrong = document.getElementById('r-wrong');
    const rCperc = document.getElementById('r-c-perc');
    const rWperc = document.getElementById('r-w-perc');
    const rScore = document.getElementById('r-score');
    const btnReview = document.getElementById('btn-review');
    const btnRetry = document.getElementById('btn-retry');
    const reviewList = document.getElementById('review-list');

    // ===== Helpers =====
    function shuffle(arr){
      for(let i=arr.length-1;i>0;i--){
        const j = Math.floor(Math.random()*(i+1));
        [arr[i],arr[j]]=[arr[j],arr[i]];
      }
      return arr;
    }

    function startTimer(){
      clearInterval(timerInterval);
      timeLeft = 30;
      elTimer.textContent = `⏱ ${timeLeft} dtk`;
      timerInterval = setInterval(()=>{
        timeLeft--;
        elTimer.textContent = `⏱ ${timeLeft} dtk`;
        if(timeLeft <= 0){
          clearInterval(timerInterval);
          autoNext();
        }
      },1000);
    }

    function autoNext(){
      if(idx < BANK.length-1){
        idx++;
        loadQuestion();
      } else {
        finalize();
      }
    }

    function loadQuestion(){
      clearInterval(timerInterval);
      questionRunning=false;
      elTimer.textContent='⏱ tekan Mulai';

      const qIndex = order[idx];
      const data = BANK[qIndex];

      elQText.textContent = data.q;
      elChoices.innerHTML = '';
      elExplain.style.display = 'none';
      elExplain.textContent = '';
      elFlag.textContent = checked[qIndex] ? 'Jawaban terkunci (sudah diperiksa).' : '';

      data.c.forEach((opt, i)=>{
        const div = document.createElement('label');
        div.className = 'choice';
        const inp = document.createElement('input');
        inp.type='radio'; inp.name='choice'; inp.value=i; inp.ariaLabel = `Pilihan ${i+1}`;
        if(answers[qIndex]===i) inp.checked = true;
        div.appendChild(inp);
        const span = document.createElement('div');
        span.innerHTML = opt;
        div.appendChild(span);

        div.addEventListener('click', ()=>{
          if(checked[qIndex]) return;
          const val = i; answers[qIndex]=val; elNext.disabled=false;
          [...document.querySelectorAll('.choice')].forEach(c=>{c.classList.remove('correct','wrong')});
        });

        elChoices.appendChild(div);
      });

      // tombol mulai per-soal
      btnQStart = document.getElementById('btn-qstart');
      if(btnQStart){
        btnQStart.disabled = false;
        btnQStart.textContent = 'Mulai Soal';
        btnQStart.onclick = () => {
          if(questionRunning) return;
          questionRunning = true;
          startTimer();
          btnQStart.disabled = true;
          btnQStart.textContent = 'Berjalan…';
        };
      }

      // progress
      elStatus.textContent = `Soal ${idx+1} dari ${BANK.length}`;
      pillProgress.textContent = `${countAnswered()}/${BANK.length}`;
      elBar.style.width = `${((idx)/(BANK.length-1))*100}%`;

      // tombol
      elPrev.disabled = idx===0;
      elNext.textContent = idx === BANK.length-1 ? 'Selesai' : 'Berikutnya ⟶';
      elNext.disabled = answers[qIndex]===null && !checked[qIndex];
    }

    function countAnswered(){
      return answers.filter(v=>v!==null).length;
    }

    function checkCurrent(){
      const qIndex = order[idx];
      const data = BANK[qIndex];
      const ans = answers[qIndex];
      if(ans===null){ return false; }
      checked[qIndex]=true;
      const choiceEls = [...document.querySelectorAll('.choice')];
      choiceEls.forEach((el,i)=>{
        el.classList.remove('correct','wrong');
        if(i===data.a) el.classList.add('correct');
        if(i===ans && ans!==data.a) el.classList.add('wrong');
      });
      elExplain.style.display='block';
      elExplain.textContent = 'Pembahasan: ' + data.e;
      updateScorePill();
      elFlag.textContent = 'Jawaban terkunci (sudah diperiksa).';
      return true;
    }

    function updateScorePill(){
      let correct=0; let attempted=0;
      for(let i=0;i<BANK.length;i++){
        if(answers[i]!==null){attempted++; if(answers[i]===BANK[i].a) correct++;}
      }
      pillScore.textContent = `Skor sementara: ${correct} benar`;
      pillProgress.textContent = `${attempted}/${BANK.length}`;
    }

    function finalize(){
      clearInterval(timerInterval);
      let correct=0; let attempted=0;
      for(let i=0;i<BANK.length;i++){
        if(answers[i]!==null){attempted++; if(answers[i]===BANK[i].a) correct++;}
      }
      const total=BANK.length; const wrong = total - correct; const score = Math.round((correct/total)*100);
      rTotal.textContent = total;
      rCorrect.textContent = correct; rWrong.textContent = wrong;
      rCperc.textContent = Math.round((correct/total)*100) + '%';
      rWperc.textContent = Math.round((wrong/total)*100) + '%';
      rScore.textContent = score;

      elQuiz.style.display='none';
      elIntro.style.display='none';
      elResult.style.display='block';

      // siapkan review
      reviewList.innerHTML='';
      order.forEach((qIdx, i)=>{
        const d=BANK[qIdx];
        const wrap=document.createElement('div');
        wrap.className='review-item';
        const userAns = answers[qIdx];
        const correct = userAns===d.a;
        wrap.innerHTML = `
          <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;">
            <div><b>Soal ${i+1}.</b> ${d.q.replace(/^\d+\)\s*/, '')}</div>
            <span class="tag">${correct?'✅ Benar':'❌ Salah/Kosong'}</span>
          </div>
          <div class="small muted" style="margin-top:6px;">Jawaban Anda: <b>${userAns!==null? d.c[userAns] : '—'}</b> · Kunci: <b>${d.c[d.a]}</b></div>
          <div style="margin-top:8px;">Pembahasan: ${d.e}</div>
        `;
        reviewList.appendChild(wrap);
      });
    }

    // ===== Events =====
    btnStart.addEventListener('click', ()=>{
      elIntro.style.display='none';
      elResult.style.display='none';
      elQuiz.style.display='block';
      loadQuestion();
    });

    btnShuffle.addEventListener('click', ()=>{
      shuffle(order);
      idx=0; answers.fill(null); checked.fill(false);
      pillScore.textContent = 'Skor: 0'; pillProgress.textContent = `0/${BANK.length}`;
    });

    btnReset.addEventListener('click', ()=>{
      order=[...BANK.keys()]; idx=0; answers.fill(null); checked.fill(false);
      clearInterval(timerInterval);
      elResult.style.display='none'; elQuiz.style.display='none'; elIntro.style.display='block';
      pillScore.textContent='Skor: 0'; pillProgress.textContent=`0/${BANK.length}`;
      elTimer.textContent='⏱ 30 dtk';
    });

    elNext.addEventListener('click', ()=>{
      // Periksa dulu (tampilkan kunci & pembahasan) jika user sudah memilih
      const ok = checkCurrent();
      if(!ok){
        // Jika belum pilih apa pun, tetap lanjut
      }
      if(idx < BANK.length-1){ idx++; loadQuestion(); } else { finalize(); }
    });

    elPrev.addEventListener('click', ()=>{ if(idx>0){ idx--; loadQuestion(); } });
    elSkip.addEventListener('click', ()=>{ autoNext(); });