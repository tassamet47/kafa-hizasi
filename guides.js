// Her senaryonun öğretici metni. Kaynak: dashvlrr YouTube kanalındaki videolar (yt = video kimlikleri).
export const YT = {
  'hAqXN9ZP0VQ': 'Doğru flick nasıl atılır?',
  'UQXWnC1g2Pk': 'Etkili tracking için 10 taktik',
  'HGvIYMUs0JM': 'Crosshair placement için 5 taktik',
  'G1mftglUar4': '60 saniyede crosshair placement',
  'Pt_U_aaROLw': "Crosshair'a mı rakibe mi odaklanmalı?",
  'RhnwA5bKrdk': 'Panik sprey nedir, nasıl bırakılır?',
  'LP9UWu7c3eU': 'Reaksiyon süresini geliştirmek için 5 taktik',
  'qMtz8D5vNMo': 'Mükemmel hassasiyet gerçek mi?',
  'bSAYdsLLJ5A': 'Mükemmel hassasiyeti asla bulamayacaksın',
  '3IvQ6EYdxV4': 'Yüksek elo için aim rutini (Polygon)',
  'h7XTVD2nvu8': 'Seni geliştirecek Aim Lab rutini',
  'JCeFJUJYr2k': 'Rank atlatan Aim Lab rutini',
  'KEabvrKHswo': 'Mekaniklerini geliştirmek için 8 taktik',
  '0EuPP-zK0Pw': 'Profesyoneller neden Ctrl kullanır?',
  's0fzsMdm9UE': 'Aimini kötüleştiren 5 alışkanlık',
  'Ok9IXtYV14c': 'Aimini geliştiren 5 alışkanlık',
  'LyujIAuZnRo': 'Aimini düzeltmek için 5 ipucu',
  'yYtzoCkN41g': 'Aimini geliştirmek için 5 ipucu',
  'LlUbV62W6wc': "Movement'ını kötüleştiren 12 alışkanlık",
  'tbG2-tgE-hE': "Movement'ını bozan 7 alışkanlık",
  'v6YgdImhIpQ': 'Aim geliştirmeye nasıl başlamalı?',
  'ytnOtB_C8-U': 'Aim hakkında doğru bilinen yanlışlar',
  '5gSAdMTOB7o': 'Tutarsız aimden kurtulmak için 5 taktik',
  '-ylkZeNN79w': 'Isınma ile aim çalışması aynı şey değil',
  'NS5h-oYGaiU': 'Aimini mahveden 5 alışkanlık',
  'uTTaQduXg-I': 'Aimim neden gelişmiyor? (soru-cevap, counter flash)',
  '2vMuMNgokkY': 'Performansında fark yaratacak 5 ipucu'
};

export const G = {
flick: {
  ne: 'Flick, nişangahı bir noktadan diğerine tek ve hızlı bir hareketle taşımaktır. Ani çıkan rakiplerde ve aynı anda birden fazla rakiple kapışırken hedefe gitmenin en hızlı yolu budur. Ama işin zor kısmı fareyi hareket ettirmek değil, onu durdurmaktır (durdurma gücü). Çoğu oyuncu hedefe gelince kolunu kilitleyerek fareyi bir anda durdurmaya çalışır. Bu, nişangahı sektirir ve kolu kastığı için flick bitince takip ya da küçük düzeltme yapamaz hale gelirsin. Bu senaryo sana "gerilim bırakma" (tension release) tekniğini öğretir: Hareketin başında kolunu hafifçe kasıp hız üretirsin, hedefe yaklaştıkça bilerek gevşersin ve fareyi kolun değil mousepad\'in sürtünmesi durdurur.',
  nasil: [
    'Rakipler geniş bir alanda tek tek belirir: yerde, kutu üstünde ya da yüksek bir platformda. 60 saniye boyunca olabildiğince çok kafa vur. Gövde vuruşu sayılmaz.',
    'Hedef belirdiği an gözünü ona çevir (1. aşama: fark et).',
    'Nişangahının hedefe ne kadar uzak olduğunu bir an ölç (2. aşama). Çoğu oyuncu bu adımı atlar, bu yüzden flick\'leri dağılır.',
    'Kolunu yaklaşık %20 güçle kasarak hareketi başlat. Uzak hedeflere bilekle değil kolla git: mesafe büyüdükçe kullanılan eklem de büyür (3. aşama).',
    'Hedefe yaklaştıkça frene yavaşça basar gibi gevşe. Fare kendiliğinden dursun.',
    'Nişangah hedefe vardığı an tıkla (4. aşama). Oyunda "hedefin üstünde miyim?" diye beklersen o artık flick değildir ve rakibe seni vurması için zaman vermiş olursun. Bu soruyu sadece antrenmanda sorabilirsin.'
  ],
  odak: [
    'Arabada frene bir anda basmak yerine yavaşça basmak: hareketin sonunda yavaşla.',
    'Flick bittiğinde kolun gevşek kalsın ki bir sonraki hedefe ya da takibe hazır ol.',
    'Hedefler arasında düz bir çizgi çiz, yay çizme.',
    'Sonuç ekranındaki "hedefi geçme" ve "kısa kalma" oranlarına bak. Asıl ölçü skorun değil, bu ikisinin azalması.'
  ],
  hata: [
    'Hedefe gelince kolunu kilitleyerek durmak: nişangah seker, kol kasılır, ikinci hedefe geç kalırsın.',
    'Her flick\'ten sonra mikro düzeltme yapmak. Böyleyse sorun hızında ya da mikronda değil, flick\'in kendisindedir.',
    'Hız için kolu sonuna kadar kasmak. Sadece nişangahı sabit tutacak kadar, %20 civarı.',
    'TikTok vuruşları peşinde koşmak. Flick\'in amacı gösteriş değil, hedefi mümkün olan en kısa sürede vurmak.'
  ],
  oyun: 'Polygon\'da orta zorlukta botu aç. Nişangahını botun kafasına çevir ve emin olduğun an ateş et. Hedefe yaklaşırken hızını kontrollü azalt, tam üzerinde durmaya çalış. Hızlı flick\'i burada ve zor botta çalış. Senin flick\'lerin kötü değil, sadece doğru tekniği bilmiyorsun: basketbolda şut tekniği gibi. Önce tekniği otur, sonra hıza bak.',
  cue: ['Başta hafif kas, yaklaşınca gevşe', 'Fren pedalına yavaş bas', 'Vardığın an tıkla', 'Uzak hedefe kolla git'],
  yt: ['hAqXN9ZP0VQ', 'bSAYdsLLJ5A']
},
pathing: {
  ne: 'Pathing, nişangahı hedefe götürürken fareyle çizdiğin yoldur. Fareyi düz götüreceğin yerde yay çizerek götürürsen hedefe geç varırsın. Bu da 200 ms\'lik refleksini 300 ms gibi hissettirir. Yani kötü pathing doğrudan tepki süreni uzatır. Bu senaryo her hareketinde çizdiğin yolu ölçer ve sana gösterir: yeşil çizgi ideal yol, kırmızı çizgi senin yolun.',
  nasil: [
    'Bir rakibin kafasını vur, yenisi belirir. Gözünü kafaya kilitle ve tek, düz bir hareketle git.',
    'Sakin ve sabit bir hızla git ve vur. Yol, hareket sırasında gösterilmez (oyunda da gösterilmez).',
    'Vurduktan sonra ideal yol yeşil, senin yolun kırmızı çizgiyle bir an görünür. İkisini karşılaştır.',
    'Hız ikinci planda. Önce düzlük, hız zamanla gelir.'
  ],
  odak: [
    'Tek bir hareket: önce yatay sonra dikey (L harfi) gitme, çapraz git.',
    'Sakin, akıcı, sallamadan.',
    'Sonuç ekranındaki "düzlük" yüzdesi.'
  ],
  hata: [
    'Hızlanmak için fareyi sallamak.',
    'Hedefin önce yüksekliğine sonra yanına gitmek.',
    'Kolu kasıp titrek bir yol çizmek.'
  ],
  oyun: 'Deathmatch\'te bir rakibe dönerken kendine "düz mü gittim?" diye sor. Aim Lab\'de çizgiden çıkmadan hedeften hedefe gittiğin "line trace" türü haritalar da aynı becerinin çalışmasıdır.',
  cue: ['Yeşil çizgiden çıkma', 'L çizme, çapraz git', 'Önce düzlük, sonra hız'],
  yt: ['LP9UWu7c3eU', 's0fzsMdm9UE']
},
micro: {
  ne: 'Mikro düzenleme, nişangah hedefe vardıktan sonra kolunu kasmadan yaptığın küçük düzeltmelerdir. İyi bir mikro düzenleme, hatalı crosshair placement\'ını ve kaçan flick\'lerini kapatır. Böylece aimindeki küçük hataları oyunda kimse fark etmez. Bu senaryoda hedefler küçük ve birbirine yakın. Ayrıca tıklamanın sayılması için nişangahın hedefin üzerinde bir an durması gerekir: üzerinden geçerken attığın acele tık sayılmaz.',
  nasil: [
    'Rakipler 18-30 metre uzakta, bir öncekinin hemen yanında belirir. Kafalar küçük.',
    'Kolunu sabit tut, düzeltmeyi bilek ve parmaklarla yap. Küçük mesafe = küçük eklem.',
    'Hedefe sakin ve akıcı yaklaş, ortasında dur, sonra tıkla.',
    'Nişangah kafada bir an oturmadan, kayarken tıklarsan vuruş sayılır ama sonuçta "kayarken tık" olarak görünür. Uzakta bu şans payıdır.'
  ],
  odak: [
    'Akıcılık (smooth): hızı yavaş yavaş artır, sertleşme.',
    'Precision: hedefin kenarında değil ortasında dur. Ortada durursan hedefin ani hareketine daha iyi tepki verirsin.',
    'Titreme sayısı: hedefin yanında ileri geri sallanmak.'
  ],
  hata: [
    'Mikroyu kolu kasarak mikro flick gibi yapmak. Böyle yaparsan hedefin kafasında şekiller çizersin. Mikrolar fren sistemi gibi çalışır.',
    'Hedefin kenarına değer değmez tıklamak.',
    'Her flick\'ten sonra mikroya muhtaç kalmak (o zaman flick\'ini çalış).'
  ],
  oyun: 'Polygon\'da geniş adımlar atıp botları sakin mikro düzenlemelerle vur. Yukarı-aşağı mikro için rampaya ya da merdivene çıkıp aşağıdaki botlara çalış. Bu, bileğinin hareketle uyum yakalamasını sağlar.',
  cue: ['Kol sabit, bilek ve parmak çalışsın', 'Ortada dur, sonra tıkla', 'Kasma, akıcı ol'],
  yt: ['LyujIAuZnRo', 's0fzsMdm9UE', 'h7XTVD2nvu8']
},
track_smooth: {
  ne: 'Tracking yani hedef takibi sadece Apex ya da Overwatch\'a özgü değildir. Valorant\'ta zıplayarak çıkan rakibi, koşan rakibi takip etmek, sprey sırasında hedefte kalmak, aimin dağıldıktan sonra toparlamak ve açı temizlerken nişangahının titrememesi tamamen tracking\'e bağlıdır. Akıcı takip, tracking\'e yeni başlayanlar için temel alıştırmadır. Hedef ara sıra yavaşlar, hızlanır ya da yön değiştirir ama bunları yumuşak yapar.',
  nasil: [
    'Sol tıkı basılı tut ve nişangahı botun kafasında tutmaya çalış. Sadece kafada geçen süre sayılır.',
    'Kolunu dirsekten itibaren sakin bırak, elini sadece "kilitle".',
    'Bilekle takip ediyorsan kolun kilitli kalsın. Kolla takip ediyorsan bileğin oynamasın.',
    'İkisini birden oynatman gerekirse her zaman önce kol, sonra bilek. Büyük düzeltmeyi kol, küçüğünü bilek yapar.'
  ],
  odak: [
    'Gözün sürekli hedefin kafasında. İyi takip iyi odak ister.',
    'Kol gevşek. Kasarsan takip akıcı değil titrek olur.',
    'Başlarda hedef yön değiştirince geride kalıp sonra "dur yetişeyim" diye hızlanman normaldir. Hızına alışmaya çalış.'
  ],
  hata: [
    'Takip ederken kolu kasmak: nişangah titrer, hedefin dışına kaçar.',
    'Önce bilek sonra kol oynatmak. Sağdan gelen topa sol ayakla şut çekmek gibidir, aimini tamamen bozar.',
    'Gözünü nişangaha dikmek.'
  ],
  oyun: 'Polygon\'da kafa takibi: hareket eden botun kafasını kolunu hiç kasmadan, mousepad\'inin alanı bitene kadar takip et. Bu hem oyundaki titreme sorununu çözer hem de açı temizlerken nişangahı daha isabetli döndürmeni sağlar.',
  cue: ['Kol gevşek, el kilitli', 'Önce kol, sonra bilek', 'Gözün kafada'],
  yt: ['UQXWnC1g2Pk', '3IvQ6EYdxV4']
},
track_reactive: {
  ne: 'Reaktif takipte hedef hiç haber vermeden aniden yön değiştirir. Ani yön değişimlerine karşı refleks geliştirir. Tepki süresi sadece ani çıkan rakibe verdiğin tepki değildir, savaşırken rakibin yön değiştirmesi de tepki süresiyle ilgilidir: önce değişimi görürsün, beynin işler, sonra fareyi hareket ettirirsin.',
  nasil: [
    'Sol tıkı basılı tut, nişangahı botun kafasında tut.',
    'Bot yön değiştirdiği an sen de değiştir. Tahmin edip erken dönme, gör ve tepki ver.',
    'Kolun yine gevşek kalsın. Yön değiştirirken sertleşme.'
  ],
  odak: [
    'Yön değişimini ilk gözün fark etsin: hedefin tamamına değil kafasına bak.',
    'Değişimden sonra hedefi kaçırdıysan sakin geri gel, sarsıntıyla değil.'
  ],
  hata: [
    'Hedefin döneceğini sanıp önceden dönmek.',
    'Yetişmek için kolu kasmak. Kasarsan bu bir takip çalışması olmaktan çıkar, mikro flick çalışmasına döner.'
  ],
  oyun: 'Deathmatch\'te rakiplerle savaşırken onların ADAD hareketlerine nişangahının nasıl tepki verdiğini izle. Kendini kayda alıp bakmak en net yöntem.',
  cue: ['Gör, sonra dön', 'Kol gevşek kalsın', 'Gözün kafada'],
  yt: ['UQXWnC1g2Pk', 'LP9UWu7c3eU']
},
track_accel: {
  ne: 'Valorant\'taki rakipler sağa sola giderken hızlanır, yön değiştirmeden önce yavaşlar ve bir an durur. İvmeli takip (kontrollü strafe), fareni hedefin hızına uydurmayı öğretir: doğru anda yavaşlamayı, doğru anda hızlanmayı. Bu, hareket okumayı (movement reading) da geliştirir. Rakip duracağını ya da yön değiştireceğini karakterinin hareketiyle belli eder. Durduğu an da genelde ateş ettiği andır.',
  nasil: [
    'Sol tıkı basılı tut, botun kafasını takip et.',
    'Bot yavaşlamaya başladığında sen de yavaşla. Kırmızı ışığı görünce frene basmak gibi.',
    'Durduğu anda nişangahın da kafada dursun. Tekrar hızlandığında onunla birlikte çık.'
  ],
  odak: [
    'Hedefin yavaşlamasını erken görmek.',
    'Kendi hızını hedefin hızına eşitlemek.',
    'Bot durduğu an nişangahın kafada mı?'
  ],
  hata: [
    'Bot durduğunda nişangahın kayıp gitmesi (fren geç).',
    'Kolu kasmak. Bu çalışmalarda kol olabildiğince sakin kalmalı.'
  ],
  oyun: 'Bu senaryo hassasiyet testinde de kullanılır. Kafayı kasmadan takip ederken nişangah sürekli geride kalıyorsa sensin biraz düşük, sürekli geçiyor ya da titriyorsa biraz yüksek olabilir. Ayarlar sayfasındaki sens karşılaştırma testini dene.',
  cue: ['Yavaşlıyor: sen de yavaşla', 'Durduğu an kafada ol', 'Kol gevşek'],
  yt: ['UQXWnC1g2Pk', 'LP9UWu7c3eU', 'bSAYdsLLJ5A']
},
switching: {
  ne: 'Switching, flick ile tracking\'in birleşimidir: bir hedefi takip ederek öldürür, sonra diğerine geçersin. Valorant\'ta asıl sorun ilk hedefe gitmek değil, ikinci ve üçüncü hedefe gitmektir. Çünkü çoğu oyuncu ilk hedefe kasarak gider ve hedefe geldiğinde de kasmaya devam eder. Mikro düzeltmeler tutarsız olur, göz-el uyumu bozulur, ikinci killde kol kilitlenir. Profesyoneller 2-3 kill momentumunu bu yüzden yakalayabiliyor: sürekli gerilimde değiller. Buna gerilim yönetimi denir ve kazanılması en zor mekaniklerden biridir.',
  nasil: [
    'Silah otomatik Vandal. Üç rakip ADAD yapıyor. Kafa tek mermi, gövde dört mermi (150 can: 100 can + 50 zırh).',
    'Bir hedefe giderken ön kolunu hafifçe kas, sadece nişangahı sabit tutacak kadar.',
    'Hedefe vardığın an kasmayı bırak, kafanın hızına uy ve ilk mermiyi kafaya koy. Uzun tarama yapma: 4. mermiden sonra namlu tırmanır.',
    'Hedef öldüğünde aynı döngüyle bir sonrakine geç: git (hafif kas), var (bırak), takip et.'
  ],
  odak: [
    'Kısaca: hedefe giderken kas, hedefe gelince bırak.',
    'Geçiş süresi (kill sonrası bir sonraki kafaya değme süresi).',
    'Hedefteyken akıcılık.'
  ],
  hata: [
    'İlk hedefe kasarak gidip kasmayı sürdürmek. Kendini izlersen genelde 2. ve 3. killerde kolunun daha tutarsız olduğunu görürsün.',
    'Hedefler arasında fareyi ortaya geri getirmek (mouse reset).',
    'Takip sırasında hedefin hızına uymak yerine sürekli flick atmak.'
  ],
  oyun: 'Deathmatch ve TDM\'de kolunu izleyerek oyna: dönerken hafif kas, hedefteyken sakin bırak. Gerekirse yavaş oyna, adam vuramasan da bu mantığı çöz. Sonra hız gelir.',
  cue: ['Giderken hafif kas', 'Varınca bırak, takip et', 'İkinci hedefte de aynı'],
  yt: ['KEabvrKHswo', '3IvQ6EYdxV4', 'h7XTVD2nvu8']
},
reflex: {
  ne: 'Tekli hedef çalışmaları, çoklu hedef çalışmalarından daha çok reaksiyon odaklıdır. Hedef aniden çıkar, gözün görür, beynin karar verir ve elin hareket eder. Bu zincir normal insanlarda 200-250 ms, oyuncularda 150-200 ms civarındadır. Bu senaryoda hedef nereden çıkacağını bilmediğin bir yerde belirir ve küçülerek kaybolur. Hatalı crosshair placement\'ta beklenmedik bir yerden çıkan rakibe vereceğin ilk mermiyi (first hit) çalışırsın.',
  nasil: [
    'Nişangahı ekranın ortasında sakin tut ve çevreni görmeye çalış.',
    'Hedef belirdiği an düz bir yolla ona git ve vardığın an tıkla.',
    'Range\'deki atış testi gibi rakip kısa süre görünür ve kaybolur. Kaçarsa "kaçırılan" sayılır. Sadece kafa vuruşu sayılır.'
  ],
  odak: [
    'Tepki süresi (ms) ve isabet birlikte. Sadece hızlı değil doğru.',
    'Düz yol: yay çizmek tepkini olduğundan uzun gösterir.',
    'Kolun hazır ama kasık değil.'
  ],
  hata: [
    'Tepki için sensi yükseltmek. Belki 2-3 ms kazandırır ama hissedilmez. Mikro düzenlemen ve takibin ise en çok etkilenen temellerdir.',
    'Hedefe gelmeden tıklamak.'
  ],
  oyun: 'Deathmatch\'te kulağını da kullan: adım sesine erken tepki vermek de reaksiyondur. Uykusuz, susuz, çok aç ya da çok tok oynamak tepkini düşürür. Yanında bir şişe su bulundur.',
  cue: ['Ortada sakin bekle', 'Gör, düz git, tıkla', 'Sens yükseltmek çözüm değil'],
  yt: ['LP9UWu7c3eU', 'h7XTVD2nvu8']
},
reaction: {
  ne: 'Saf tepki süresi testi: nişangahın köşede hazır, rakip duvarın arkasından koşarak çıkar. Fareyi hareket ettirmeden sadece göz, beyin ve parmak zincirini ölçer. Valorant\'ta açı tutarken yaşadığın an tam olarak budur. Günlük antrenmanın başında bir "nabız" gibi kullan. Uykusuz ya da yorgun olduğun günlerde değer yükselir. O gün ağır antrenman yerine hafif ısınma yap.',
  nasil: [
    'Nişangah duvar kenarında, kafa hizasında hazır. Fareyi oynatma.',
    'Rakip göründüğü an tıkla. Görmeden tıklarsan tur tekrarlanır.',
    '5 tur sonunda ortalama ve en iyi süren görünür.'
  ],
  odak: ['Köşeye bak, tahmin etme.', 'Parmağın tetikte ama gergin değil.'],
  hata: ['Ritmi tahmin edip erken tıklamak.', 'Tek bir kötü sonuca takılmak. Ortalamaya bak.'],
  oyun: 'Tepki süresi doğuştan sabit değildir. Odak, uyku, su ve dikey video tüketimi bile onu etkiler. Gün içinde kısa videolara biraz ara vermek odağını gözle görülür şekilde toparlar.',
  cue: ['Köşeyi izle', 'Gör ve tıkla'],
  yt: ['LP9UWu7c3eU', 'yYtzoCkN41g', 'NS5h-oYGaiU']
},
hold: {
  ne: 'Bir açıyı tutarken nişangahını nereye koyduğun, refleks verip veremeyeceğini belirler. Tepki süren 200 ms civarında olduğu için koşarak gelen bir rakibe nişangahı duvara çok yakın koyarsan muhtemelen tepki veremezsin. Kural şu: Koşma sesi duyuyorsan nişangahını duvardan daha geniş koy (yaklaşık iki parmak boşluk). Ses yoksa ve rakip adım adım temizliyorsa bir parmak boşluk yeterli, böylece durduğu an vurursun. Savunmadayken gözün nişangahta değil, rakibin çıkacağı duvar çizgisinde olmalı. Rakip çıkınca gözünle kafasını takip edip nişangahına geldiğinde vurursun.',
  nasil: [
    'Her turda bir bot bir duvarın arkasından çıkar. Kulaklık tak.',
    'Koşan botun ayak sesini duyarsın (hangi yandan geldiği de kulaktan anlaşılır). Yürüyerek gelen bot sessizdir.',
    'Sese göre nişangahını kafa hizasında ve doğru boşlukta yerleştir: ses varsa geniş, yoksa dar.',
    'Gözünü duvarın kenarına ver, bekle. Bot çıktığı an vur.',
    'Bazı turlarda bot sadece bir an görünüp geri kaçar (jiggle peek). Ona mermi harcama, sakin kal.',
    'Bazı turlarda bot bir kutunun üstünden çıkar: kafa hizası değişir.'
  ],
  odak: [
    'Kafa hizası: hizayı mesafeye ve zemine göre ayarla.',
    'Boşluk: koşana geniş, yürüyene dar.',
    'Göz duvar çizgisinde, nişangahta değil.'
  ],
  hata: [
    'Nişangahı duvarın üstüne yapıştırmak.',
    'Savunmadayken nişangaha bakarak beklemek. Çevresel görüşe kalırsın ve tepkin gecikir.',
    'Jiggle\'a mermi harcamak.'
  ],
  oyun: 'Boş haritada arkadaşına gir-çık yaptır ve her açının kafa hizasını öğren. Tracker\'da HS oranının en düşük olduğu haritayı bul ve önce onu çalış. Ayak seslerine dikkat etmeyi TDM\'de çalış: zeminin sesi ve yakınlık sana rakibin ne zaman çıkacağını söyler.',
  cue: ['Ses var mı? Geniş koy', 'Ses yok: bir parmak', 'Göz duvar çizgisinde'],
  yt: ['G1mftglUar4', 'HGvIYMUs0JM', 'Pt_U_aaROLw', 'Ok9IXtYV14c']
},
placement: {
  ne: 'Crosshair placement, nişangahı önceden doğru yere koymaktır. Flick ya da takip gibi aktif aim değil, öldürme süreni (time to kill) düşüren pasif bir beceridir. Aynı rankta ve aynı silahla iki oyuncudan en hızlı öldüren kazanır. Hız için en etkili yol da daha çok aim çalışmak değil, nişangahını hedefe yakın tutmaktır: Van\'dan yola çıkan süper araba, Tekirdağ\'dan yola çıkan Doğan\'dan önce İstanbul\'a varamaz. Ne kadar çok flick atıyorsan placement\'ın o kadar kötü demektir. Bu senaryoda bir kapının önünden yan yan geçersin ve içerisi dilim dilim açılır (pizza kesmek gibi). Bot göründüğü anda nişangahının kafaya ne kadar uzak olduğu ölçülür.',
  nasil: [
    'A/D ile kapının önünden kendin geç. Shift\'e basılı tutarsan yürürsün (sessiz ve isabete daha yakın).',
    'Nişangahı kapının açılan kenarında, kafa hizasında tut.',
    'Kenar açıldıkça nişangahı duvara yakın ama duvarın üstüne gelmeden kaydır.',
    'Rakibi görünce dur (ya da ters tuşla counter-strafe yap) ve vur: hareket halindeyken mermi sapar.',
    'Bot görünür görünmez vur. Bazı botlar platformda ya da kutunun üstünde: hizayı yüksekliğe göre ayarla. Bazen oda boştur, o zaman ateş etme.'
  ],
  odak: [
    'Burada saldıran sensin, o yüzden gözün nişangahta olmalı. Gözün nereye bakıyorsa nişangahın da orada olmalı.',
    'Uzaktaki hedefte nişangahı daha dar, yakındakinde daha geniş tut.',
    'Sonuç ekranındaki "ön nişan hatası": 3°\'nin altı iyi.'
  ],
  hata: [
    'Yere ya da gökyüzüne bakarak yürümek.',
    'Nişangahı duvarın üstünde kaydırmak: rakip kenarda pusmuyorsa ona dönmek zorunda kalırsın.',
    'Gözünle temizleyip nişangahı unutmak.'
  ],
  oyun: 'Deathmatch\'te her ölümünden sonra kendine "bu fight\'ta nişangahım nerede olmalıydı?" diye sor. Polygon\'da önüne Sage duvarı kurup kenardan botları temizleyerek de çalışabilirsin. Düz duvarlardan referans al, rampalarda kafa hizası değişir.',
  cue: ['Kenara yakın, üstünde değil', 'Kafa hizası', 'Göz nişangahta'],
  yt: ['HGvIYMUs0JM', 'LyujIAuZnRo', 'yYtzoCkN41g']
},
panic: {
  ne: 'Panik sprey, rakibi görünce heyecanlanıp nişangah daha hedefe gelmeden taramaya başlamaktır. Ctrl\'ye basıp tararsın ama nişangahın hedefte mi bilmezsin ve kolay bir hedef olursun. Sprey kontrolü ancak ilk mermi isabet ettikten sonra yapılır. İlk mermiyi yiyen rakip yavaşlar, avantaj sende olur. Bu senaryoda silah otomatik. İlk isabetten önce boşa giden her mermi "panik mermisi" sayılır.',
  nasil: [
    'Sol tık basılı tutulursa otomatik ateş eder.',
    'Bot çıkınca önce nişangahı kafasına getir, emin ol, sonra ateş et.',
    'İlk mermi tuttuysa (gövde de olsa) taramaya devam edebilirsin, artık sayılmaz.',
    'Bot 2 saniye içinde ölmezse seni vurmuş sayılır. Yani çok da bekleme.'
  ],
  odak: ['Sıra: gör, nişangah hedefte mi?, ateş.', 'İlk mermi isabeti.', 'Disiplin yüzdesi.'],
  hata: [
    'Rakibi görür görmez tetiğe basmak.',
    'Iskaladıktan sonra dağılmış nişangahla taramaya devam etmek. Tutmadıysa dur, hareket et, toparla.'
  ],
  oyun: 'Polygon\'da orta botta fareni yavaşça çevirip emin olunca ateş et. Maçtan önce 3-4 Deathmatch/TDM\'i sakin, kafa odaklı ve hareketli oyna. Bu modlarda Ctrl\'ye basmak pek akla gelmez ve alışkanlık kırılır. Uzak (10-15 m üstü) rakibe eğilip sprey atma: sprey o mesafede tutmaz, sen de kolay hedef olursun.',
  cue: ['Önce emin ol', 'İlk mermi tuttu mu?', 'Tutmadıysa tarama'],
  yt: ['RhnwA5bKrdk', 's0fzsMdm9UE', '0EuPP-zK0Pw']
},
doubletap: {
  ne: 'Kanaldaki Polygon ısınma rutininde yer alan "double tap": iki bot arasında hızlı hızlı tek mermi. Oyun öncesi hız kazandırır ve aynı anda iki rakip çıktığında tepki verebilmeyi öğretir. Hem tepki hem isabetli flick çalışmasıdır. Önce uzak mesafe (hedefler yakın aralıklı), sonra orta mesafe (hedefler geniş aralıklı) gelir.',
  nasil: [
    'İki bot belirir. İkisini de kafadan, olabildiğince hızlı vur. Kafa dışı vuruş botu öldürmez.',
    'Fareyi ortaya geri getirme (mouse reset yapma). İkinci bot neredeyse oradan devam et.',
    'Çiftler uzak ve orta mesafe arasında sırayla değişir.'
  ],
  odak: ['İlk mermi isabeti.', 'İkinci hedefe düz yol.', 'Çift süresi.'],
  hata: ['İkinci hedefe kolu kilitli gitmek.', 'Her çiftten sonra fareyi ortalamak. Mouse nerede bittiyse oradan devam edebilmelisin.'],
  oyun: 'Polygon\'da iki botu uzaktan, sonra orta mesafeden hızlı hızlı tap\'le. Klasik ile yakın mesafe vur-çek de aynı amaca hizmet eder: hedefler arası mesafeyi ölçmek ve mouse reset\'i bırakmak.',
  cue: ['İki kafa, iki mermi', 'Mouse reset yok', 'Düz yol'],
  yt: ['3IvQ6EYdxV4', 'v6YgdImhIpQ']
},
counterstrafe: {
  ne: 'Valorant\'ta hareket ederken attığın mermi sapar. İsabet için durman gerekir. Ama nişan almak "gör, hareket et, dur, nişangahı getir, ateş et" değildir. Buradaki "dur ve nişangahı getir" kısmı fazlalıktır. Nişangahı hareket ederken zaten kafaya getirmiş olmalısın, durduğun an ateş edersin. Ters yön tuşuna kısa basarak (counter-strafe) çok daha hızlı durursun.',
  nasil: [
    'A ve D ile sürekli sağa sola hareket et. Yerinde durursan uyarı alırsın.',
    'Bot belirince hareket etmeye devam ederken nişangahı kafasına taşı.',
    'Ters yön tuşuna dokunup dur ve tek mermi at. Hareketliyken attığın mermi sapar ve sayaçta görünür.',
    'Iskalarsan aynı yerde durup tekrar ateş etme: hareket et, toparla, tekrar dur ve at.'
  ],
  odak: ['Durduğun an ile ateş anının aynı olması.', '"Hareketliyken ateş" sayısı sıfıra insin.', 'Duruş süresi.'],
  hata: [
    'Hareketliyken tıklamak.',
    'Durup sonra nişangahı aramaya başlamak.',
    'Iskaladıktan sonra yerinde durup tekrar sıkmak. Valorant sıra tabanlı bir düello gibidir.'
  ],
  oyun: 'Polygon: seviyene göre orta ya da zor botu aç. Bir yöne koş, bot doğunca dur ve vur. Bir de bot doğduğunda botun yönüne doğru hareket edip sonra vurmayı dene. Bu peek atarken çok işine yarar.',
  cue: ['Hareket ederken nişan al', 'Ters tuşla dur, vur', 'Hareketliyken ateş yok'],
  yt: ['Ok9IXtYV14c', 'LlUbV62W6wc', 's0fzsMdm9UE']
},
nomouse: {
  ne: 'Kanalda "movement\'ımı en çok geliştiren çalışmalardan biri" diye anlatılan alıştırma: fareyi hiç oynatmadan, sadece hareketle nişangahı hedefin üzerine getirip vurmak. Nerede duracağını ve ne zaman durman gerektiğini öğretir. Peek atarken nerede durursan nereye görüneceğini bilmeni sağlar.',
  nasil: [
    'Bu senaryoda fare kilitli, nişangah sabit.',
    'Bot sağında ya da solunda belirir. A/D ile kayarak nişangahını kafaya hizala.',
    'Durduğunda nişangah kafada olmalı. Ancak o zaman tek mermi at.',
    'Hedefi geçersen geri dön. Kaç kez geçtiğin sayılır.'
  ],
  odak: ['Durma mesafesini hissetmek: tuşu bıraktıktan sonra karakter biraz daha kayar.', 'Ters tuşla erken frenlemek.'],
  hata: ['Tuşu geç bırakıp hedefi geçmek.', 'Hareketliyken ateş etmek.'],
  oyun: 'Polygon\'da praktiği aç, fareni hiç kullanmadan sadece hareketle botun kafasına gelip vur. Birkaç günde peek\'lerinde nerede durduğunu fark etmeye başlarsın.',
  cue: ['Fare yok, sadece adım', 'Erken frenle', 'Durunca vur'],
  yt: ['3IvQ6EYdxV4', 'LlUbV62W6wc']
},
tapmove: {
  ne: 'Uzun adımlar atarken aynı anda hedefin kafasını takip etmek, hareketinle fare hakimiyetinin uyum yakalamasını sağlar. Böylece durduğun an nişangahın zaten kafada olur. Kanala göre ortalama 2 dakika yapmak bile çok etkilidir. Isınmanın ilk adımı olarak kullan.',
  nasil: [
    'A ve D ile uzun, sakin adımlar at (bir yöne en az 1,5 metre).',
    'Hareket ederken nişangahı botun kafasında tut. Sadece hareketliyken kafada geçen süre sayılır.',
    'Bir yönde durduğunda bir kez tıkla, sonra diğer yöne adımla.'
  ],
  odak: ['Hareket ederken kafada kalma yüzdesi.', 'Durduğun an isabet.', 'Kol gevşek: bu bir takip çalışması.'],
  hata: ['Kısa ve hızlı ADAD yapmak (bu senaryoda uzun adım istiyoruz).', 'Durmadan ateş etmek.'],
  oyun: 'Polygon\'da botlara uzun adımlarla yaklaşırken kafalarını takip et, durunca tap\'le. Rampaya çıkıp aynısını yukarı-aşağı mikrolar için yap.',
  cue: ['Uzun adım', 'Hareket ederken kafada kal', 'Durunca tek mermi'],
  yt: ['Ok9IXtYV14c', 'ytnOtB_C8-U', '3IvQ6EYdxV4']
},
duel: {
  ne: 'Kanala göre Valorant düelloları çok hızlı, sıra tabanlı bir savaş gibidir: Önce sen ateş edersin, rakip kaçar. Sonra o ateş eder, sen kaçarsın. Iskaladıktan sonra yerinde durup ateş etmeye devam edersen sıranı rakibe vermemiş, ona kendini hedef yapmış olursun. Buna "rakibin ateşine saygı" diyor. Rakibin ateş sırası geldiğinde hareketi yarıda kesip "rakip durdu, vurayım" dersen kaybedersin.',
  nasil: [
    'Rakip sırayla şunları yapar: ADAD ile kayar, ters tuşla durur, nişan alıp 3 mermi atar (namlu ateşi ve sesi), bir an toparlanır.',
    'Rakip durduğu an ya ondan önce vur ya da yön değiştir. Rakip seni kendi tepki süresi kadar gecikmeyle görür: tam o an ters yöne dönersen mermisi boşa gider. Sabit hızla tek yöne koşmak da tahmin edilir, o da vurulur.',
    'Ateş ettikten sonraki kısa toparlanma anı senin sıran: dur ve kafasına vur.',
    'Bot kayarken ateş edersen zor bir hedefe mermi harcarsın. İsabet etmezse sıra ona geçer.'
  ],
  odak: ['Sırayı okumak: rakip durdu = ateş edecek, toparlanma = senin sıran.', 'Dur-vur senkronu.', 'Hasar almadan öldürmek.'],
  hata: ['Rakip nişan alırken durmak.', 'Iskalayınca aynı yerde tekrar sıkmak.', 'Rastgele ADAD. Her hareketin bir amacı olmalı.'],
  oyun: 'Deathmatch\'te kendini kayda al: ilk mermini kaçırdığında ne yapıyorsun? Yerinde sıkmaya devam ediyorsan bu senaryoyu sık oyna. Rakip mermisini tutturduysa Vandal\'la orta mesafede taramaya devam et. Operatörün karşısındaysan her zaman hareket et.',
  cue: ['Rakip durdu: yön değiştir', 'Ateşten sonra: dur, vur', 'Sıraya saygı'],
  yt: ['Ok9IXtYV14c', 'LyujIAuZnRo', 'tbG2-tgE-hE']
},
longstrafe: {
  ne: '15 metreden uzaktaki rakiplere kısa sağ-sol adımlar (short strafe) işe yaramaz: uzaktaki küçük hareketler perspektif yüzünden gözüne neredeyse hiç hareket etmiyormuş gibi gelir. Uzun strafe\'te kafayı takip etmeye çalışmazsın. Nişangahı gideceğin yönün tersine koyar, gideceğin yöne yürürsün. Nişangah kafanın üstüne geldiğinde durup ateş edersin.',
  nasil: [
    'Bot 20-30 metre uzakta, kıpırdamadan durur.',
    'Nişangahını kafa hizasında, botun bir yanında tut. Botun olduğu yöne doğru yürü.',
    'Fareyle takip etme! Nişangah kafadan geçerken dur ve tek mermi at.',
    'Vurunca yeni bot çıkar. Iskalarsan uzun adımla öbür yöne geç ve tekrar dene.'
  ],
  odak: ['Fare sadece başlangıç hizası için. Gerisi adım.', 'Doğru anda durmak.'],
  hata: ['Uzak mesafede fareyle kafa takibi yapmaya çalışmak (sayaçta "fareyle kovaladın" diye görünür).', 'Uzaktaki rakibe Ctrl\'yle sprey.'],
  oyun: 'Polygon\'da botu uzak mesafeye ayarla ve iki mermi iki mermi (burst) çalış. Sonra Deathmatch\'te uzak rakiplerde nişangahı hareketinle kafaya getirmeyi dene.',
  cue: ['Uzakta fareyle kovalama', 'Ters koy, yürü, dur, vur'],
  yt: ['s0fzsMdm9UE']
},
flash: {
  ne: 'Valorant\'ta ölümlerin bir kısmı aimden değil, flaşı yüzüne yemekten gelir. Kör dodge\'lama (flash dodge), flaşın fırlatma sesini duyup patlamadan önce sırtını dönmek, patladıktan hemen sonra geri dönüp flaşla çıkan rakibe hazır olmaktır. Rakip flaşını attıktan sonra neredeyse her zaman hemen arkasından çıkar. Bu yüzden asıl beceri iki parçalı: zamanında arkanı dönmek ve zamanında geri dönmek. Kanalda buna "counter flash" yani rakibin flaş zamanlamasını okuyup ona göre hareket etmek de deniyor.',
  nasil: [
    'Kulaklık tak. Her turda karşında bir duvar köşesi var. Nişangahını köşenin kafa hizasına koy ve bekle.',
    'Köşenin arkasından flaş fırlatıldığında bir vınlama sesi duyarsın. Ses 3D: hangi köşeden geldiğini kulaktan anlarsın.',
    'Sesi duyar duymaz flaştan en az 90° uzağa dön. Flaş görüş alanının ortasına ne kadar yakın patlarsa o kadar uzun kör olursun; yan tarafta patlarsa yarım kör olursun.',
    'Patlama sesini duyduğun an köşeye geri dön ve nişangahı kafa hizasına getir.',
    'Rakip flaşın hemen arkasından köşeden çıkar. Seni vurmadan önce indir.',
    'Bazı flaşlar "pop flash": çok kısa sürede patlar. Daha hızlı dönmen gerekir. Seviye arttıkça bunların oranı artar.'
  ],
  odak: [
    'Sesi duyduğun an tepki: flaşı gözünle görmeyi bekleme.',
    'Tam sırt: yarım dönüş yetmez, flaş en az 90° arkanda patlamalı.',
    'Geri dönüşte nişangah doğrudan köşenin kafa hizasına gelsin. Rakibi arama, onun çıkacağı yeri bekle.'
  ],
  hata: [
    'Flaşı görmek için bakmak: flaş zaten görüldüğünde kör eder.',
    'Arkasını dönüp orada kalmak: rakip flaşla çıktığında sen hâlâ duvara bakıyorsun.',
    'Flaş kaçırmak için sensi yükseltmek. Kanaldan: orta ve düşük sensle de flaş dodge\'lanır; yüksek sens sadece vurmanı zorlaştırır.'
  ],
  oyun: 'Rakipte flaşı olan bir karakter varsa (Phoenix, Skye, Breach, KAY/O, Yoru gibi) flaş geleceğini önceden tahmin et; takımından bilgi iste. Olası flaş yerlerinde açıya sırtın yarı dönük girebilir ya da flaş sesini bekleyip ondan sonra peek atabilirsin. Custom game\'de bir arkadaşına flaş attırıp dönme zamanlamasını çalış.',
  cue: ['Sesi duy: sırtını dön', 'Patlama: geri dön', 'Köşenin kafa hizası'],
  yt: ['uTTaQduXg-I', 'bSAYdsLLJ5A', '2vMuMNgokkY']
},
peek: {
  ne: 'Gir-çık (jiggle peek), siperden çok kısa bir adımla çıkıp hemen geri girerek açıda kimin olduğunu görmektir. Rakip seni gördükten sonra tepki verip ateş etmesi 200-300 ms sürer. O süreden kısa görünürsen bilgiyi bedavaya alırsın. Kanalda açıkça söyleniyor: gir-çık bilgi içindir, rakibi vurmak için değil. Prefire denemek ya da iki açılı bir yere girmeden önce kim nerede görmek için kullanılır.',
  nasil: [
    'Her turda bir duvarın arkasındasın. Duvarın sağında, uzakta bir rakip açıyı tutuyor; nerede olduğunu bilmiyorsun.',
    'D ile kısa bir adım atıp çık, rakibi gördüğün an A ile (ters tuş) geri gir.',
    'Rakip seni belli bir süreden uzun görürse ateş eder. Bu süre seviye arttıkça kısalır.',
    'Rakibi gördükten sonra siperine dönüp 0,35 saniye gizli kalırsan tur başarılı. Ne kadar kısa göründüysen o kadar puan.',
    'İstersen ateş edip indirebilirsin, ama bu senaryonun amacı bilgi almak.'
  ],
  odak: [
    'Çıkış mesafesi: açıyı görecek kadar çık, fazlası seni daha uzun gösterir.',
    'Ters tuşla geri dönüş: tuşu bırakmak yetmez, karakter kayar.',
    'Rakibin yerini aklında tut: sonraki gerçek peek\'te nişangahını oraya hazırlayacaksın.'
  ],
  hata: [
    'Bilgi almak için çıkıp açıda durmak.',
    'Hep aynı uzaklıkta ve aynı ritimde gir-çık yapmak: rakip zamanlamanı okur.',
    'Anlık görüldükten sonra aynı yerden tekrar çıkmak. Kanaldan: rakip senin konumunu anlık görüntü olarak kaydeder; bir adım sağa ya da sola yer değiştir.',
    'Vurmak için çıkıp ateş ettikten sonra geri kaçmak. Rakip nişangahını genelde duracağın yerin biraz gerisine koyar; peek attığın yöne devam et.'
  ],
  oyun: 'Deathmatch\'te köşelerde gir-çık yapıp rakibin seni vurup vuramadığına bak. Peek atarken duvara ne çok yakın ne de çok uzak dur: duvara yapışırsan rakibin ilk nişangah koyduğu yere çıkarsın, en arkaya yapışırsan rakip küçülür ve sen yavaş çıkarsın. Ortadan çık.',
  cue: ['Kısa çık, ters tuşla gir', 'Gördün mü? Hemen geri', 'Gir-çık bilgi içindir'],
  yt: ['tbG2-tgE-hE', 'Ok9IXtYV14c', 'LlUbV62W6wc']
},
spray: {
  ne: 'Vandal ya da Phantom\'la sol tıkı basılı tuttuğunda ilk birkaç mermiden sonra namlu yukarı tırmanır, sonra sağa sola savrulur. Sprey kontrolü bu tepmeyi fareyi aşağı (ve gerekirse yana) çekerek dengelemektir. Ama kanalın altını çizdiği nokta şu: sprey kontrolü rakibi görünce Ctrl\'ye basıp taramak değildir. Sprey ancak ilk mermin rakibe isabet ettiyse, rakip çok yakındaysa ya da spreyin zaten rakibe denk geliyorsa mantıklıdır. Bu yüzden bu senaryo hem çekme tekniğini hem de "ilk mermi tuttu mu?" disiplinini ölçer.',
  nasil: [
    'Valorant Range\'deki gibi 8-15 metredeki bir duvara sprey atarsın, mermi izleri duvarda kalır. Sarı iz ilk mermin.',
    'Sol tıkı basılı tut. 4. mermiden itibaren nişan hızla yukarı tırmanır, 10. mermiden sonra sağa sola savrulur. Bırakınca 0,3-0,4 saniyede toparlanır.',
    'Ateşle aynı anda fareyi sabit bir hızla aşağı çek, savrulmaya başlayınca ters yöne düzelt.',
    'Ctrl ya da C ile eğilirsen tepme yaklaşık %20 azalır.',
    'Bıraktığında ilk merminin çevresinde gövde genişliğinde (50 cm) yeşil bir halka çıkar. Her spreyin ilk 12 mermisinden kaçının bu halkaya düştüğü sayılır.'
  ],
  odak: [
    'İlk mermi: kafada başlamayan sprey zaten kayıptır.',
    'Çekme hızı: 3. mermiden itibaren tepme hızlanır, çekmeni de hızlandır.',
    'Kısa sprey: 10-12 mermiden sonra bırak, toparla.'
  ],
  hata: [
    'Rakibi görür görmez eğilip taramak (panik sprey).',
    'Fareyi geç çekmeye başlamak: ilk 3-4 mermi kafanın üstünden geçer.',
    'Uzaktaki rakibe (15 metre üstü) eğilip sprey atmak. Kanaldan: o mesafede sprey tutmaz ve yerinde durduğun için kolay hedef olursun.'
  ],
  oyun: 'Range\'de duvara 10-15 metreden sprey atıp mermi izlerine bak, deseni gör. Polygon\'da botu orta mesafeye koyup ilk mermi kafa, sonra eğilip çekerek sprey çalış. Maçta uzak rakibe tek tek ya da 2\'li burst at.',
  cue: ['İlk mermi kafada', 'Ateşle birlikte aşağı çek', 'Kısa sprey, bırak, toparla'],
  yt: ['0EuPP-zK0Pw', 'RhnwA5bKrdk', 's0fzsMdm9UE']
},
vertical: {
  ne: 'Valorant\'ta rakipler sadece sağa sola hareket etmez: yüksek bir kutudan atlayan, ip ya da kalkan yükselticiyle havaya çıkan, yüksekten bıçakla düşen karakterler sürekli dikey hareket eder. Bu senaryo, kanaldaki Polygon rutininde geçen düşen hedefe dikey atış çalışmasının karşılığı. Nişangahını aşağı-yukarı takip ettirmeyi ve rakip yere inmeden onu vurmayı öğretir.',
  nasil: [
    'Rakipler ya arkadaki yüksek platformdan atlar ya da yerden havaya sıçrar.',
    'Rakibin kafasını gözünle takip et, nişangahını düşüş hızıyla birlikte aşağı kaydır.',
    'Havadayken vurursan ekstra puan alırsın. Yere indikten kısa süre sonra seni vurur.',
    'Vandal: kafa tek mermi, gövde dört mermi.'
  ],
  odak: ['Dikey takip: rakip hızlandıkça (yerçekimi) sen de hızlan.', 'Önden flick atmak yerine hedefin hızına uy, sonra tıkla.'],
  hata: ['Yere inmesini beklemek.', 'Havadaki rakibe önden flick atıp ıskalamak.'],
  oyun: 'Polygon\'da yüksek bir yere çıkıp aşağıdaki botlara ateş et ya da bir arkadaşının Jett veya Raze ile havadan inişlerini Deathmatch\'te kolla. Rampa ve merdivenlerden inerken nişangahın aşağı yukarı nasıl hareket etmesi gerektiğini hisset.',
  cue: ['Düşüşle birlikte aşağı', 'Havadayken vur'],
  yt: ['3IvQ6EYdxV4', 'LyujIAuZnRo']
},
botcount: {
  ne: 'Kanaldaki ısınma rutini Polygon\'da hareket ederek zor bot yapmakla biter ve skor bir "ısındım mı?" göstergesi olarak kullanılır. Isınmamışken skor düşüktür, ısınınca kendi ortalamana çıkar. Bu senaryo benzer bir ölçüm: 30 bot sırayla belirir, hızlıca sağa sola kayar ve kısa sürede kaybolur. Kafa tek mermi, gövde iki mermi.',
  nasil: [
    'WASD ile hareket edebilirsin. Hareketliyken attığın mermi sapar, durarak vur.',
    '30 botun kaçını vurduğun skorundur.',
    'Kendi ortalamana yaklaştığında ısınmışsın demektir. O gün için yeterli.'
  ],
  odak: ['Sakin ilk mermi.', 'Hareket et ama ateş anında dur.'],
  hata: ['Panik sprey.', 'Botların çıkış yerine göre nişangahını hazırlamamak.'],
  oyun: 'Bu senaryo Valorant\'taki zor botun birebir kopyası değil. Skorunu Polygon\'daki skorunla değil, kendi geçmişinle kıyasla. Gün içinde ısınmadan sonra ek olarak 3-5 Deathmatch ve TDM gir: DM aktif aimi ve harita hakimiyetini, TDM pasif aimi ve silah hakimiyetini geliştirir.',
  cue: ['Durarak vur', 'İlk mermi sakin'],
  yt: ['3IvQ6EYdxV4', 'bSAYdsLLJ5A']
}
};

export const RULES = [
 {i:'🧠', h:'Kas hafızası yok, motor öğrenme var', p:'Hafıza kasta değil beyindedir. Aim, beynin gördüğüne göre hareketi anlık ayarlamayı ve hatasını düzeltmeyi öğrenmesidir. Bu yüzden mousepad aşınınca ya da sens biraz değişince aim\'in silinmez, sadece kısa bir alışma süreci yaşarsın. Yeni bir şehirde araba sürmek gibi: direksiyon yine senin elinde.', yt:'qMtz8D5vNMo'},
 {i:'🎚️', h:'Mükemmel sens yok, doğru aralık var', p:'800 DPI\'da 0,25 ile 0,6 arası (eDPI 200-480) önerilen aralık, 0,4 üstüne çıkmaman tavsiye ediliyor. 1600 DPI\'da bunun yarısı. Sens bir araçtır. Kolunu doğru kullanmayı öğrenirsen hemen her sens senin için "mükemmel" olur. Arkana hızlı dönmek ya da flash kaçırmak için sens yükseltme, rakibi vurmak için seç.', yt:'bSAYdsLLJ5A'},
 {i:'💪', h:'Parmak, bilek, kol: mesafeye göre eklem', p:'Parmaklar küçük, bilek orta, kol büyük düzenlemeleri yapar. Hedef uzaklaştıkça kullanılan eklem büyür. Her yere bilekle dönmeye çalışmak hatalı tekniktir. Takipte önce kol, sonra bilek.', yt:'bSAYdsLLJ5A'},
 {i:'🔥', h:'Isınma ve antrenman aynı şey değil', p:'Isınma seni hazırlar, antrenman geliştirir. Isınmada kolunu yormadan tüm eklemlerini çalıştır ve en fazla 40 dakika tut. Ağır aim antrenmanını günün dereceli maçlarını bitirdikten sonra yap. 45-60 dk aim trainer, 20-30 dk Polygon, sonra DM ve TDM yeterli. Yorgun yapılan 3 saat, doğru yapılan 1 saatten kötü olabilir.', yt:'-ylkZeNN79w'},
 {i:'📈', h:'Kolaylaştıkça zorlaştır, 1-2 haftada değiştir', p:'İlk hafta hızlı gelişirsin, sonra yavaşlar. Bu normal. 10 kiloyla curl yapan sporcunun zamanla ağırlığı artırması gibi, rutinler kolaylaştıkça zorlaştır. Sıkılmamak için 1-2 haftada bir aynı bölgeyi çalıştıran farklı senaryolara geç. Bu sitede seviye sistemi bunu otomatik yapar.', yt:'NS5h-oYGaiU'},
 {i:'🦵', h:'Zayıf yönünü çalış', p:'Flick\'in iyi ama takibin titrekse daha çok flick çalışmak yanlış. Aim temelleri maçtaki her senaryoyu etkiler, birinde kötüysen hepsi etkilenir. Sadece üst vücut çalışıp bacak gününü atlayan sporcu olma.', yt:'5gSAdMTOB7o'},
 {i:'🎯', h:'Puan değil, doğru teknik', p:'Aim trainer\'da skor ve doğruluk yüzdesine takılma. Tek ölçün çalışmayı doğru teknikle yapıp yapamadığın olsun. Emin değilsen o senaryonun adını aratıp başka aimer\'ların nasıl oynadığını izle.', yt:'v6YgdImhIpQ'},
 {i:'🗺️', h:'Aim trainer kası öğretir, oyun aktarır', p:'Aim trainer, maçta 10 dakikada bir yaşadığın senaryoyu dakikada yüzlerce kez yaşatır. Ama sadece onunla rank atlanmaz. Polygon kası oyuna entegre eder, DM ve TDM ise gerçek koşullara aktarır. Rutinden sonra en az üçer DM ve TDM gir.', yt:'ytnOtB_C8-U'},
 {i:'🏆', h:'Hiçbir aim rutini tek başına rank atlatmaz', p:'Aim rutini doğru zamanda doğru adamı vurmanı sağlar, rank atlamanı değil. Adam vuramamanın sebebi özgüvensiz peek, hatalı crosshair placement, gereksiz hareket ya da eksik oyun bilgisi olabilir. Ölümlerini izle: aiminden mi öldün, hareketinden mi, dikkatsizlikten mi?', yt:'JCeFJUJYr2k'},
 {i:'👀', h:'Savunmada hedefe, saldırıda nişangaha bak', p:'Bir açıyı tutuyorsan gözün rakibin çıkacağı duvar çizgisinde olsun, çıkınca kafasını gözünle takip et. Peek atıyor ya da temizliyorsan nişangahını gözün gibi kullan: gözün nereye bakıyorsa nişangahın orada.', yt:'Pt_U_aaROLw'},
 {i:'🫁', h:'Su, uyku, nefes', p:'Yetersiz su ve uyku aimini doğrudan etkiler. Masanda dolu bir şişe dursun. Aşırı aç ya da tok oynama. Heyecanını kontrol edemiyorsan: burnundan karnına nefes al, 4 saniye tut, 5-10 saniyede ağızdan yavaşça ver. Maçtan önce 5-10 kez, tilt olunca maç içinde 1-2 kez.', yt:'yYtzoCkN41g'},
 {i:'🔧', h:'Sürekli ayar değiştirme', p:'Ayarlar oyununun en fazla %10\'unu etkiler ama sürekli değiştirmek mentalini bozar: "ya eski sensim olsaydı vururdum". Sorun aiminde mi, oyun bilginde mi, odağında mı? Önce ona bak.', yt:'5gSAdMTOB7o'}
];
