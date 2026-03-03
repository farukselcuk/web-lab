 # CSS Kararlari

 ## 1. Breakpoint Secimi

 - 640px ve 1024px breakpointlerini sectim cunku 640px alti tipik mobil telefon genisligini, 640–1024px arasi tablet ve kucuk dizustulerin dikey/yatay kullanimini, 1024px uzeri ise masaustu deneyimini temsil ediyor.
 - Icerigim bu noktalarda duzeni degistiriyor: 640px uzerinde "Hakkimda" bolumu tek sutundan iki sutunlu duzene donusuyor ve form butonu tam genislikten cikiyor; 1024px uzerinde ise proje kartlari en az 3 sutunlu grid haline geliyor.

 ## 2. Layout Tercihleri

 - Header icin Flexbox sectim cunku logo ve navigasyon ogelerini tek eksen uzerinde hizalamak ve mobilde dikey, buyuk ekranlarda yatay duzene gecmek icin Flex en pratik yapi.
 - Proje kartlari icin Grid kullandim; kart sayisi degisken oldugu ve hem satir hem sutun duzenini ayni anda kontrol etmek istedigim icin Grid ile repeat(auto-fit, minmax(...)) yontemi responsive ve temiz bir cozum sagliyor.
 - Grid icinde auto-fit kullandim, cunku kapsayici genislediginde bos sutunlar yaratmak yerine mevcut kartlarin genisleyip alani doldurmasini istiyorum.

 ## 3. Design Tokens

 - Renk paletinde birincil renk olarak laciverde yakin bir mavi (primary) ve onu destekleyen daha acik bir mavi (secondary) sectim; arka plan ve yuzeyler icin acik gri tonlari kullanarak okuma kolayligini korudum.
 - Spacing skalasini 4px tabanli (0.25rem katlari) olarak belirledim; boylece margin/padding degerlerini tekrar kullanmak ve duzeni tutarli tutmak kolaylasti.
 - Fluid typography icin clamp degerlerini body icin --text-base, basliklar icin --text-xl/2xl/3xl seklinde ayarladim; minimumlari okunabilir seviyede tuttum, tercih edilen degerde rem + vw karisimi kullanarak ekran genisligine gore akici ama kontrollu bir olceklenme sagladim.

 ## 4. Responsive Stratejiler

 - Mobile-first yaklasiminda once en dar ekran icin temel CSS yazdim, daha sonra sadece gerekli yerlerde @media (min-width: 640px) ve @media (min-width: 1024px) ile ek duzenlemeler ekledim.
 - Breakpointlerde degisen elemanlar: Hakkimda bolumunun sutun sayisi, proje kartlarinin sutun sayisi, header’in hizalamasi ve submit butonunun genisligi; icerigi ayni tutup sadece layoutu cihaz genisligine gore ayarliyorum.
 - Gorsel boyutlarini img icin max-width: 100% ve proje kartlarinda object-fit: cover ile yonettim; boylece goruntuler kapsayiciya tasmadan sigiyor ve farkli en/boy oranlarinda bile duzgun kirpilmis gorunuyor.

