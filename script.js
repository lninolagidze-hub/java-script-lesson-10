

      // დროს შქმნა და ამ დროის გადაკეთება რიცხვად
        // ვღებთ ახლანდელი დროს რიცხვში გფადაყვანილს და ვითვლით მანძილს 15 აპრილსად ა ახლანდელ დროს შპრ, მერე შმოიგვყავს საღითაოდ მურმივი ცვლადები 
    // საათი დარჩემილი დორიდან, დღე,, წუთი და წამი. შმდეგ უკვეeiHiemelSi ემელში ვწერთ ამ ცვლადებს მმანა სანამ არ უარყოფითი არ გახდება ეს სხვაობა, 
    // აღნიშნულ დროსა, ანუ 15 აპრილსა და მიმიდნარე დროს შორის es maqvs gamokenebuli imoto rom shetskdes tvlao clearInterval(countdownFunction); 
    // da querySelector(".countdown").innerHTML = "We Have Launched!"; imitom orm am sdrois natvslad am comianershi gmaochndes es teqsti. rom ukve gaveshvton,
    // document.querySelector(".countdown").style.display = "none" es ki vikhmare imistvis rom  gavaqro es witebi da wanmedi ekranidan, roca dro gava,
    //  floow gamovukene ceilis natvslad, rom qvevit momrgvalos da ar anaxos imaze meti, rats sealurad darcjenilia

    
    const launchDate = new Date("April 12, 2026 00:00:00").getTime(); 



  
    const countdownFunction = setInterval(function() 


    {

        const now = new Date().getTime();                   
        const distance = launchDate - now;

    

        const dd = Math.floor(distance  /(1000 * 60 * 60 * 24));
        const hh = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mm = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const ss = Math.floor((distance % (1000 * 60)) / 1000);

   

        document.getElementById("dd").innerHTML = dd;
        document.getElementById("hh").innerHTML = hh;
        document.getElementById("mm").innerHTML = mm;
        document.getElementById("ss").innerHTML = ss;



        
        if (distance < 0) {
            clearInterval(countdownFunction);
            document.querySelector("h1").innerHTML = "We Have Launched!";
            document.querySelector(".countdown").style.display = "none"
        }

    }, 1000);
