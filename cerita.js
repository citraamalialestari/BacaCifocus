/* Cerita klasik (domain publik / cerita rakyat) yang ditulis ulang dengan bahasa sederhana.
   Tiap baris = satu kalimat: Inggris | Jerman | Prancis | Indonesia. Tanda + = paragraf baru. */
const TEKS=[];
/* Tanda ? = pertanyaan pilihan, * dan - = dua pilihan, > dan < = tanggapan untuk tiap pilihan. */
function T(id,jenis,lv,topik,asal,s){const L=['en','de','fr','id'];const pot=x=>{const c=x.split('|').map(y=>y.trim());return Object.fromEntries(L.map((l,i)=>[l,c[i]]))};
 const b=s.trim().split('\n').map(x=>x.trim()).filter(Boolean),r={id,jenis,lv,topik,asal,judul:pot(b[0]),isi:[]};
 for(const x of b.slice(1)){const k={'?':'q','*':'a','-':'b','>':'ra','<':'rb'}[x[0]];if(k){r[k]=pot(x.slice(1));continue}const p=x[0]==='+';r.isi.push(Object.assign({p},pot(p?x.slice(1):x)))}TEKS.push(r)}

T('kura','cerita',1,'fabel','Aesop',`
The Tortoise and the Hare|Die Schildkröte und der Hase|La Tortue et le Lièvre|Kura-kura dan Kelinci
A hare is very fast.|Ein Hase ist sehr schnell.|Un lièvre est très rapide.|Seekor kelinci sangat cepat.
A tortoise is very slow.|Eine Schildkröte ist sehr langsam.|Une tortue est très lente.|Seekor kura-kura sangat lambat.
The hare laughs at her every day.|Der Hase lacht jeden Tag über sie.|Le lièvre rit d'elle chaque jour.|Si kelinci menertawakannya setiap hari.
+"Let's race," says the tortoise.|„Machen wir ein Rennen“, sagt die Schildkröte.|« Faisons une course », dit la tortue.|"Ayo balapan," kata si kura-kura.
"With you? That is funny!" says the hare.|„Mit dir? Das ist lustig!“, sagt der Hase.|« Avec toi ? C'est drôle ! » dit le lièvre.|"Sama kamu? Lucu sekali!" kata si kelinci.
+The next morning, all the animals come.|Am nächsten Morgen kommen alle Tiere.|Le lendemain matin, tous les animaux viennent.|Esok paginya, semua binatang datang.
The race starts.|Das Rennen beginnt.|La course commence.|Balapan dimulai.
The hare runs, and soon he is far away.|Der Hase läuft, und bald ist er weit weg.|Le lièvre court, et bientôt il est très loin.|Si kelinci berlari, dan sebentar saja sudah jauh.
He looks back and sees nobody.|Er schaut zurück und sieht niemanden.|Il regarde derrière lui et ne voit personne.|Ia menoleh ke belakang dan tidak melihat siapa-siapa.
"I have a lot of time," he thinks.|„Ich habe viel Zeit“, denkt er.|« J'ai beaucoup de temps », pense-t-il.|"Waktuku masih banyak," pikirnya.
He sits under a tree and sleeps.|Er sitzt unter einem Baum und schläft.|Il s'assoit sous un arbre et il dort.|Ia duduk di bawah pohon lalu tidur.
+The tortoise does not stop.|Die Schildkröte macht keine Pause.|La tortue ne s'arrête pas.|Si kura-kura tidak berhenti.
She walks step by step.|Sie geht Schritt für Schritt.|Elle marche pas à pas.|Ia berjalan selangkah demi selangkah.
She sees the hare, but she says nothing.|Sie sieht den Hasen, aber sie sagt nichts.|Elle voit le lièvre, mais elle ne dit rien.|Ia melihat si kelinci, tetapi tidak berkata apa-apa.
+In the evening the hare wakes up.|Am Abend wacht der Hase auf.|Le soir, le lièvre se réveille.|Sore harinya si kelinci terbangun.
He runs very fast, but it is too late.|Er läuft sehr schnell, aber es ist zu spät.|Il court très vite, mais c'est trop tard.|Ia berlari sangat cepat, tetapi sudah terlambat.
The tortoise is already there!|Die Schildkröte ist schon da!|La tortue est déjà là !|Si kura-kura sudah sampai!
+"Slow is not a problem," she says and smiles.|„Langsam ist kein Problem“, sagt sie und lächelt.|« Être lente n'est pas un problème », dit-elle en souriant.|"Lambat bukan masalah," katanya sambil tersenyum.
"But never stop."|„Aber bleib nie stehen.“|« Mais ne t'arrête jamais. »|"Tapi jangan pernah berhenti."`);

T('bubur','cerita',1,'dongeng','Grimm',`
The Sweet Porridge|Der süße Brei|La Bouillie sucrée|Bubur Manis
A girl lives with her mother in a small house.|Ein Mädchen wohnt mit seiner Mutter in einem kleinen Haus.|Une fille habite avec sa mère dans une petite maison.|Seorang anak perempuan tinggal bersama ibunya di rumah kecil.
They are poor, and they have no food.|Sie sind arm, und sie haben kein Essen.|Elles sont pauvres et elles n'ont rien à manger.|Mereka miskin dan tidak punya makanan.
+The girl goes into the forest.|Das Mädchen geht in den Wald.|La fille va dans la forêt.|Anak itu pergi ke hutan.
There she meets an old woman.|Dort trifft es eine alte Frau.|Là, elle rencontre une vieille femme.|Di sana ia bertemu seorang perempuan tua.
"I have a little pot for you," says the woman.|„Ich habe einen kleinen Topf für dich“, sagt die Frau.|« J'ai un petit pot pour toi », dit la femme.|"Aku punya panci kecil untukmu," kata perempuan itu.
"Say: Little pot, cook!"|„Sag: Töpfchen, koche!“|« Dis : Petit pot, cuis ! »|"Katakan: Panci kecil, masaklah!"
"Then it makes good, sweet porridge."|„Dann macht er guten, süßen Brei.“|« Alors il fait de la bonne bouillie sucrée. »|"Lalu ia membuat bubur manis yang enak."
"Say: Little pot, stop! Then it stops."|„Sag: Töpfchen, steh! Dann hört er auf.“|« Dis : Petit pot, arrête ! Alors il s'arrête. »|"Katakan: Panci kecil, berhenti! Maka ia berhenti."
+Now the girl and her mother eat every day.|Jetzt essen das Mädchen und seine Mutter jeden Tag.|Maintenant, la fille et sa mère mangent tous les jours.|Sekarang anak itu dan ibunya makan setiap hari.
They are happy.|Sie sind glücklich.|Elles sont heureuses.|Mereka bahagia.
+One day the girl is not at home.|Eines Tages ist das Mädchen nicht zu Hause.|Un jour, la fille n'est pas à la maison.|Suatu hari anak itu tidak ada di rumah.
The mother is hungry and says: "Little pot, cook!"|Die Mutter hat Hunger und sagt: „Töpfchen, koche!“|La mère a faim et dit : « Petit pot, cuis ! »|Ibunya lapar dan berkata, "Panci kecil, masaklah!"
She eats and eats, but the pot does not stop.|Sie isst und isst, aber der Topf hört nicht auf.|Elle mange et mange, mais le pot ne s'arrête pas.|Ia makan dan makan, tetapi panci itu tidak berhenti.
The mother does not know the right word!|Die Mutter kennt das richtige Wort nicht!|La mère ne connaît pas le bon mot !|Si ibu tidak tahu kata yang benar!
+The porridge is in the kitchen, then in the house, then in the street.|Der Brei ist in der Küche, dann im Haus, dann auf der Straße.|La bouillie est dans la cuisine, puis dans la maison, puis dans la rue.|Bubur itu ada di dapur, lalu di seluruh rumah, lalu di jalan.
Soon the whole village is full of porridge.|Bald ist das ganze Dorf voll Brei.|Bientôt, tout le village est plein de bouillie.|Tidak lama kemudian seluruh desa penuh bubur.
Then the girl comes home and says: "Little pot, stop!"|Da kommt das Mädchen nach Hause und sagt: „Töpfchen, steh!“|Alors la fille rentre et dit : « Petit pot, arrête ! »|Lalu anak itu pulang dan berkata, "Panci kecil, berhenti!"
The pot stops.|Der Topf hört auf.|Le pot s'arrête.|Panci itu berhenti.
+But the people must eat a lot before they can go home!|Aber die Leute müssen viel essen, bevor sie nach Hause gehen können!|Mais les gens doivent beaucoup manger avant de pouvoir rentrer !|Tetapi orang-orang harus makan banyak sebelum bisa pulang!`);

T('singa','cerita',1,'fabel','Aesop',`
The Lion and the Mouse|Der Löwe und die Maus|Le Lion et la Souris|Singa dan Tikus
A big lion sleeps in the grass.|Ein großer Löwe schläft im Gras.|Un grand lion dort dans l'herbe.|Seekor singa besar tidur di rumput.
A little mouse runs over his nose.|Eine kleine Maus läuft über seine Nase.|Une petite souris court sur son nez.|Seekor tikus kecil berlari di atas hidungnya.
The lion wakes up and catches her.|Der Löwe wacht auf und fängt sie.|Le lion se réveille et l'attrape.|Singa itu bangun dan menangkapnya.
+"Please do not eat me!" says the mouse.|„Bitte friss mich nicht!“, sagt die Maus.|« S'il te plaît, ne me mange pas ! » dit la souris.|"Tolong jangan makan aku!" kata si tikus.
"One day I can help you."|„Eines Tages kann ich dir helfen.“|« Un jour, je peux t'aider. »|"Suatu hari aku bisa menolongmu."
The lion laughs.|Der Löwe lacht.|Le lion rit.|Singa itu tertawa.
"You are so small! How can you help me?"|„Du bist so klein! Wie kannst du mir helfen?“|« Tu es si petite ! Comment peux-tu m'aider ? »|"Kamu kecil sekali! Bagaimana kamu bisa menolongku?"
But he is in a good mood, and he opens his paw.|Aber er hat gute Laune, und er öffnet seine Pfote.|Mais il est de bonne humeur et il ouvre sa patte.|Tetapi hatinya sedang senang, dan ia membuka cakarnya.
"Go home, little one," he says.|„Geh nach Hause, Kleine“, sagt er.|« Rentre chez toi, petite », dit-il.|"Pulanglah, si kecil," katanya.
+Some days later, the lion walks into a net.|Einige Tage später läuft der Löwe in ein Netz.|Quelques jours plus tard, le lion tombe dans un filet.|Beberapa hari kemudian, singa itu masuk ke dalam jaring.
He is strong, but the net is stronger.|Er ist stark, aber das Netz ist stärker.|Il est fort, mais le filet est plus fort.|Ia kuat, tetapi jaring itu lebih kuat.
He cries very loud.|Er ruft sehr laut.|Il crie très fort.|Ia berteriak sangat keras.
+The mouse hears him and comes fast.|Die Maus hört ihn und kommt schnell.|La souris l'entend et arrive vite.|Si tikus mendengarnya dan segera datang.
She bites the net with her little teeth.|Sie beißt mit ihren kleinen Zähnen in das Netz.|Elle mord le filet avec ses petites dents.|Ia menggigit jaring itu dengan gigi kecilnya.
Bite, bite, bite, and the lion is free!|Biss für Biss, und der Löwe ist frei!|Elle mord, elle mord, et le lion est libre !|Gigit, gigit, gigit, dan singa itu bebas!
+"Thank you, my friend," says the lion.|„Danke, meine Freundin“, sagt der Löwe.|« Merci, mon amie », dit le lion.|"Terima kasih, temanku," kata singa itu.
"Now I know: a small friend can be a big help."|„Jetzt weiß ich: Eine kleine Freundin kann eine große Hilfe sein.“|« Maintenant je sais : une petite amie peut être une grande aide. »|"Sekarang aku tahu: teman kecil bisa jadi pertolongan besar."`);

T('kancil','cerita',1,'nusantara','Cerita rakyat Indonesia',`
The Mouse-Deer and the Crocodiles|Der Zwerghirsch und die Krokodile|Le Cerf-souris et les Crocodiles|Kancil dan Buaya
Kancil is a mouse-deer.|Kancil ist ein Zwerghirsch.|Kancil est un cerf-souris.|Kancil adalah seekor pelanduk.
He is small, but he is very clever.|Er ist klein, aber er ist sehr klug.|Il est petit, mais il est très malin.|Ia kecil, tetapi sangat cerdik.
+One day he stands by a river.|Eines Tages steht er an einem Fluss.|Un jour, il est au bord d'une rivière.|Suatu hari ia berdiri di tepi sungai.
On the other side there is a tree with sweet red fruit.|Auf der anderen Seite steht ein Baum mit süßen roten Früchten.|De l'autre côté, il y a un arbre avec des fruits rouges et sucrés.|Di seberang ada pohon dengan buah merah yang manis.
Kancil is hungry, but there are many crocodiles in the water.|Kancil hat Hunger, aber im Wasser sind viele Krokodile.|Kancil a faim, mais il y a beaucoup de crocodiles dans l'eau.|Kancil lapar, tetapi ada banyak buaya di air.
+He has an idea.|Er hat eine Idee.|Il a une idée.|Ia punya ide.
"Hello, crocodiles!" he calls.|„Hallo, Krokodile!“, ruft er.|« Bonjour, les crocodiles ! » appelle-t-il.|"Halo, para buaya!" panggilnya.
"The king has a present for you."|„Der König hat ein Geschenk für euch.“|« Le roi a un cadeau pour vous. »|"Raja punya hadiah untuk kalian."
"But first I must count you."|„Aber zuerst muss ich euch zählen.“|« Mais d'abord, je dois vous compter. »|"Tapi aku harus menghitung kalian dulu."
"Please make a long line."|„Bitte macht eine lange Reihe.“|« Faites une longue ligne, s'il vous plaît. »|"Tolong buat barisan panjang."
+The crocodiles are happy and make a line.|Die Krokodile freuen sich und machen eine Reihe.|Les crocodiles sont contents et font une ligne.|Para buaya senang dan membuat barisan.
Now there is a bridge over the river!|Jetzt gibt es eine Brücke über den Fluss!|Maintenant, il y a un pont sur la rivière !|Sekarang ada jembatan di atas sungai!
Kancil jumps from one crocodile to the next.|Kancil springt von einem Krokodil zum nächsten.|Kancil saute d'un crocodile à l'autre.|Kancil melompat dari satu buaya ke buaya berikutnya.
"One, two, three, four, five!"|„Eins, zwei, drei, vier, fünf!“|« Un, deux, trois, quatre, cinq ! »|"Satu, dua, tiga, empat, lima!"
+Then he is on the other side.|Dann ist er auf der anderen Seite.|Puis il est de l'autre côté.|Lalu ia sudah di seberang.
"Where is our present?" ask the crocodiles.|„Wo ist unser Geschenk?“, fragen die Krokodile.|« Où est notre cadeau ? » demandent les crocodiles.|"Mana hadiah kami?" tanya para buaya.
"There is no present," laughs Kancil.|„Es gibt kein Geschenk“, lacht Kancil.|« Il n'y a pas de cadeau », rit Kancil.|"Tidak ada hadiah," Kancil tertawa.
"But thank you for the bridge!"|„Aber danke für die Brücke!“|« Mais merci pour le pont ! »|"Tapi terima kasih untuk jembatannya!"
+The crocodiles are angry, but Kancil eats the sweet fruit.|Die Krokodile sind böse, aber Kancil isst die süßen Früchte.|Les crocodiles sont en colère, mais Kancil mange les fruits sucrés.|Para buaya marah, tetapi Kancil makan buah yang manis itu.`);

T('gagak','cerita',2,'fabel','La Fontaine',`
The Crow and the Fox|Die Krähe und der Fuchs|Le Corbeau et le Renard|Gagak dan Rubah
A crow found a big piece of cheese.|Eine Krähe fand ein großes Stück Käse.|Un corbeau a trouvé un gros morceau de fromage.|Seekor gagak menemukan sepotong keju besar.
She flew up into a tall tree with it.|Sie flog damit auf einen hohen Baum.|Il s'est envolé avec lui dans un grand arbre.|Ia terbang ke pohon tinggi membawa keju itu.
She wanted to eat in peace.|Sie wollte in Ruhe essen.|Il voulait manger tranquillement.|Ia ingin makan dengan tenang.
+But a fox smelled the cheese and stopped under the tree.|Aber ein Fuchs roch den Käse und blieb unter dem Baum stehen.|Mais un renard a senti le fromage et s'est arrêté sous l'arbre.|Tetapi seekor rubah mencium bau keju itu dan berhenti di bawah pohon.
"Good morning, beautiful crow!" he said.|„Guten Morgen, schöne Krähe!“, sagte er.|« Bonjour, beau corbeau ! » a-t-il dit.|"Selamat pagi, gagak yang cantik!" katanya.
"How your feathers shine in the sun!"|„Wie deine Federn in der Sonne glänzen!“|« Comme tes plumes brillent au soleil ! »|"Betapa bulumu berkilau di bawah matahari!"
"I have never seen a bird like you."|„Ich habe noch nie einen Vogel wie dich gesehen.“|« Je n'ai jamais vu un oiseau comme toi. »|"Aku belum pernah melihat burung sepertimu."
+The crow was very proud, but she kept her beak closed.|Die Krähe war sehr stolz, aber sie hielt ihren Schnabel geschlossen.|Le corbeau était très fier, mais il gardait son bec fermé.|Gagak itu sangat bangga, tetapi paruhnya tetap tertutup.
"There is only one thing I do not know," the fox went on.|„Nur eines weiß ich nicht“, sprach der Fuchs weiter.|« Il y a une seule chose que je ne sais pas », a continué le renard.|"Hanya satu hal yang tidak kutahu," lanjut si rubah.
"Is your voice as beautiful as your feathers?"|„Ist deine Stimme so schön wie deine Federn?“|« Ta voix est-elle aussi belle que tes plumes ? »|"Apakah suaramu seindah bulumu?"
"Then you are the queen of the forest!"|„Dann bist du die Königin des Waldes!“|« Alors tu es le roi de la forêt ! »|"Kalau begitu kaulah penguasa hutan ini!"
+The crow could not wait any longer.|Die Krähe konnte nicht länger warten.|Le corbeau ne pouvait plus attendre.|Gagak itu tidak bisa menunggu lagi.
She opened her beak wide and sang.|Sie öffnete den Schnabel weit und sang.|Il a ouvert grand le bec et a chanté.|Ia membuka paruhnya lebar-lebar dan bernyanyi.
It sounded terrible, and the cheese fell down.|Es klang schrecklich, und der Käse fiel hinunter.|C'était horrible, et le fromage est tombé.|Suaranya jelek sekali, dan kejunya jatuh.
+The fox caught it at once.|Der Fuchs fing ihn sofort.|Le renard l'a attrapé tout de suite.|Rubah itu langsung menangkapnya.
"Thank you for breakfast," he said with his mouth full.|„Danke für das Frühstück“, sagte er mit vollem Mund.|« Merci pour le petit déjeuner », a-t-il dit la bouche pleine.|"Terima kasih sarapannya," katanya dengan mulut penuh.
"I will give you a lesson for it."|„Dafür gebe ich dir eine Lektion.“|« Pour cela, je te donne une leçon. »|"Sebagai gantinya kuberi kamu satu pelajaran."
"Be careful when someone says only nice things about you."|„Sei vorsichtig, wenn jemand nur nette Dinge über dich sagt.“|« Fais attention quand quelqu'un dit seulement de belles choses sur toi. »|"Hati-hati kalau seseorang hanya berkata yang manis tentangmu."
+The crow said nothing, but she never forgot that morning.|Die Krähe sagte nichts, aber sie vergaß diesen Morgen nie.|Le corbeau n'a rien dit, mais il n'a jamais oublié ce matin-là.|Gagak itu diam saja, tetapi ia tidak pernah melupakan pagi itu.`);

T('bintang','cerita',2,'dongeng','Grimm',`
The Star Money|Die Sterntaler|Les Étoiles d'or|Uang Bintang
Once there was a little girl who had no parents and no home.|Es war einmal ein kleines Mädchen, das keine Eltern und kein Zuhause hatte.|Il était une fois une petite fille qui n'avait ni parents ni maison.|Dahulu ada seorang anak perempuan yang tidak punya orang tua dan rumah.
She had only her clothes and a piece of bread in her hand.|Es hatte nur seine Kleider und ein Stück Brot in der Hand.|Elle avait seulement ses vêtements et un morceau de pain dans la main.|Ia hanya punya baju yang dipakainya dan sepotong roti di tangan.
But she had a good heart, and she went out into the world.|Aber es hatte ein gutes Herz, und es ging hinaus in die Welt.|Mais elle avait bon cœur, et elle est partie dans le monde.|Tetapi hatinya baik, dan ia pergi menjelajah dunia.
+On the road she met a poor man.|Auf der Straße traf es einen armen Mann.|Sur la route, elle a rencontré un pauvre homme.|Di jalan ia bertemu seorang lelaki miskin.
"Please give me something to eat, I am so hungry," he said.|„Bitte gib mir etwas zu essen, ich habe solchen Hunger“, sagte er.|« Donne-moi quelque chose à manger, s'il te plaît, j'ai si faim », a-t-il dit.|"Tolong beri aku sesuatu untuk dimakan, aku lapar sekali," katanya.
The girl gave him all her bread and walked on.|Das Mädchen gab ihm sein ganzes Brot und ging weiter.|La fille lui a donné tout son pain et a continué son chemin.|Anak itu memberikan semua rotinya lalu berjalan terus.
+Then a child came and cried: "My head is so cold!"|Dann kam ein Kind und weinte: „Mein Kopf ist so kalt!“|Puis un enfant est venu en pleurant : « J'ai si froid à la tête ! »|Lalu datang seorang anak sambil menangis, "Kepalaku dingin sekali!"
The girl gave the child her hat.|Das Mädchen gab dem Kind seine Mütze.|La fille a donné son bonnet à l'enfant.|Anak perempuan itu memberikan topinya.
Another child had no coat, so she gave away her coat.|Ein anderes Kind hatte keinen Mantel, also gab es ihm seinen Mantel.|Un autre enfant n'avait pas de manteau, alors elle a donné le sien.|Anak lain tidak punya mantel, jadi ia memberikan mantelnya.
+In the evening she came to a dark forest.|Am Abend kam es in einen dunklen Wald.|Le soir, elle est arrivée dans une forêt sombre.|Malam harinya ia tiba di hutan yang gelap.
It was cold, and now she had almost nothing.|Es war kalt, und jetzt hatte es fast nichts mehr.|Il faisait froid, et maintenant elle n'avait presque plus rien.|Udara dingin, dan sekarang ia hampir tidak punya apa-apa.
She stood still and looked up at the sky.|Es blieb stehen und sah zum Himmel hinauf.|Elle est restée là et a regardé le ciel.|Ia berdiri diam dan memandang ke langit.
+Suddenly the stars began to fall.|Plötzlich begannen die Sterne zu fallen.|Tout à coup, les étoiles ont commencé à tomber.|Tiba-tiba bintang-bintang mulai berjatuhan.
They fell all around her and became bright gold coins.|Sie fielen überall um es herum und wurden zu hellen Goldmünzen.|Elles tombaient tout autour d'elle et devenaient des pièces d'or brillantes.|Bintang-bintang itu jatuh di sekelilingnya dan menjadi koin emas yang terang.
She was wearing a new, warm dress of the finest cloth.|Es trug ein neues, warmes Kleid aus feinstem Stoff.|Elle portait une nouvelle robe chaude, en tissu très fin.|Ia mengenakan gaun baru yang hangat dari kain terhalus.
+She collected the coins, and she was never poor again.|Es sammelte die Münzen und war nie wieder arm.|Elle a ramassé les pièces et n'a plus jamais été pauvre.|Ia mengumpulkan koin-koin itu, dan tidak pernah miskin lagi.
And of course, she always shared what she had.|Und natürlich teilte es immer, was es hatte.|Et bien sûr, elle a toujours partagé ce qu'elle avait.|Dan tentu saja, ia selalu berbagi apa yang ia punya.`);

T('timun','cerita',2,'nusantara','Cerita rakyat Jawa',`
Timun Mas, the Golden Cucumber|Timun Mas, die goldene Gurke|Timun Mas, le Concombre d'or|Timun Mas
An old woman lived alone near the forest and wished for a child.|Eine alte Frau lebte allein am Wald und wünschte sich ein Kind.|Une vieille femme vivait seule près de la forêt et rêvait d'avoir un enfant.|Seorang perempuan tua hidup sendirian di dekat hutan dan ingin punya anak.
One night a green giant knocked at her door.|Eines Nachts klopfte ein grüner Riese an ihre Tür.|Une nuit, un géant vert a frappé à sa porte.|Suatu malam seorang raksasa hijau mengetuk pintunya.
+"Plant this cucumber seed," he said.|„Pflanze diesen Gurkenkern“, sagte er.|« Plante cette graine de concombre », a-t-il dit.|"Tanamlah biji timun ini," katanya.
"You will get a daughter, but when she is seventeen, she is mine."|„Du wirst eine Tochter bekommen, aber wenn sie siebzehn ist, gehört sie mir.“|« Tu auras une fille, mais quand elle aura dix-sept ans, elle sera à moi. »|"Kamu akan mendapat anak perempuan, tetapi saat umurnya tujuh belas, ia milikku."
The woman was afraid, but she planted the seed.|Die Frau hatte Angst, aber sie pflanzte den Kern.|La femme avait peur, mais elle a planté la graine.|Perempuan itu takut, tetapi ia menanam biji itu.
+Soon a golden cucumber grew in the garden.|Bald wuchs eine goldene Gurke im Garten.|Bientôt, un concombre d'or a poussé dans le jardin.|Tak lama kemudian tumbuh timun emas di kebun.
Inside it was a baby girl.|Darin war ein kleines Mädchen.|À l'intérieur, il y avait une petite fille.|Di dalamnya ada bayi perempuan.
The old woman called her Timun Mas and loved her very much.|Die alte Frau nannte sie Timun Mas und liebte sie sehr.|La vieille femme l'a appelée Timun Mas et l'a beaucoup aimée.|Perempuan tua itu menamainya Timun Mas dan sangat menyayanginya.
+Seventeen years later, the giant came back.|Siebzehn Jahre später kam der Riese zurück.|Dix-sept ans plus tard, le géant est revenu.|Tujuh belas tahun kemudian, raksasa itu kembali.
"Run, my child!" cried the mother and gave her a small bag.|„Lauf, mein Kind!“, rief die Mutter und gab ihr einen kleinen Beutel.|« Cours, mon enfant ! » a crié la mère en lui donnant un petit sac.|"Lari, Nak!" teriak ibunya sambil memberinya kantong kecil.
"Throw these things behind you."|„Wirf diese Dinge hinter dich.“|« Jette ces choses derrière toi. »|"Lemparkan barang-barang ini ke belakangmu."
+First Timun Mas threw cucumber seeds, and a thick garden grew.|Zuerst warf Timun Mas Gurkenkerne, und ein dichter Garten wuchs.|D'abord, Timun Mas a jeté des graines de concombre, et un jardin épais a poussé.|Pertama Timun Mas melempar biji timun, dan tumbuhlah kebun yang lebat.
Then she threw needles, and they became a wall of bamboo.|Dann warf sie Nadeln, und sie wurden zu einer Wand aus Bambus.|Puis elle a jeté des aiguilles, et elles sont devenues un mur de bambou.|Lalu ia melempar jarum, dan jarum itu menjadi dinding bambu.
Then she threw salt, and it became a wide sea.|Dann warf sie Salz, und es wurde zu einem weiten Meer.|Ensuite, elle a jeté du sel, et il est devenu une grande mer.|Lalu ia melempar garam, dan garam itu menjadi laut yang luas.
But the giant was strong, and he did not give up.|Aber der Riese war stark, und er gab nicht auf.|Mais le géant était fort, et il n'abandonnait pas.|Tetapi raksasa itu kuat, dan ia tidak menyerah.
+Only one thing was left: some shrimp paste.|Nur eine Sache war übrig: etwas Garnelenpaste.|Il restait une seule chose : un peu de pâte de crevettes.|Hanya tersisa satu benda: sedikit terasi.
Timun Mas threw it, and the ground became hot mud.|Timun Mas warf sie, und der Boden wurde zu heißem Schlamm.|Timun Mas l'a jetée, et le sol est devenu de la boue chaude.|Timun Mas melemparnya, dan tanah menjadi lumpur panas.
The giant sank slowly and was never seen again.|Der Riese sank langsam und wurde nie wieder gesehen.|Le géant a coulé lentement, et on ne l'a plus jamais revu.|Raksasa itu tenggelam perlahan dan tidak pernah terlihat lagi.
+Timun Mas walked home, and her mother was already waiting at the door.|Timun Mas ging nach Hause, und ihre Mutter wartete schon an der Tür.|Timun Mas est rentrée à la maison, et sa mère l'attendait déjà à la porte.|Timun Mas berjalan pulang, dan ibunya sudah menunggu di pintu.`);

T('bremen','cerita',2,'dongeng','Grimm',`
The Town Musicians of Bremen|Die Bremer Stadtmusikanten|Les Musiciens de Brême|Para Musisi Kota Bremen
A donkey had worked for a farmer for many years.|Ein Esel hatte viele Jahre für einen Bauern gearbeitet.|Un âne avait travaillé pour un fermier pendant de longues années.|Seekor keledai sudah bertahun-tahun bekerja untuk seorang petani.
Now he was old, and the farmer did not want him any more.|Jetzt war er alt, und der Bauer wollte ihn nicht mehr.|Maintenant il était vieux, et le fermier ne voulait plus de lui.|Sekarang ia tua, dan petani itu tidak menginginkannya lagi.
"I will go to Bremen and become a musician," he thought.|„Ich gehe nach Bremen und werde Musiker“, dachte er.|« Je vais aller à Brême et devenir musicien », a-t-il pensé.|"Aku akan pergi ke Bremen dan menjadi musisi," pikirnya.
+On the way he met a tired dog, a sad cat and a loud rooster.|Unterwegs traf er einen müden Hund, eine traurige Katze und einen lauten Hahn.|En chemin, il a rencontré un chien fatigué, un chat triste et un coq bruyant.|Di jalan ia bertemu anjing yang lelah, kucing yang sedih, dan ayam jago yang berisik.
They were all old, and nobody wanted them.|Sie waren alle alt, und niemand wollte sie.|Ils étaient tous vieux, et personne ne voulait d'eux.|Mereka semua sudah tua, dan tidak ada yang menginginkan mereka.
"Come with me," said the donkey, "we will find something better."|„Kommt mit“, sagte der Esel, „wir finden etwas Besseres.“|« Venez avec moi, a dit l'âne, nous trouverons quelque chose de mieux. »|"Ikutlah denganku," kata keledai, "kita akan menemukan sesuatu yang lebih baik."
+At night they saw a light in the forest.|In der Nacht sahen sie ein Licht im Wald.|La nuit, ils ont vu une lumière dans la forêt.|Malam harinya mereka melihat cahaya di hutan.
It came from a house where robbers were eating a big dinner.|Es kam aus einem Haus, in dem Räuber ein großes Abendessen aßen.|Elle venait d'une maison où des voleurs mangeaient un grand dîner.|Cahaya itu dari rumah tempat para perampok sedang makan malam besar.
+The animals made a plan.|Die Tiere machten einen Plan.|Les animaux ont fait un plan.|Para binatang itu membuat rencana.
The dog climbed on the donkey, the cat on the dog, and the rooster on the cat.|Der Hund stieg auf den Esel, die Katze auf den Hund und der Hahn auf die Katze.|Le chien est monté sur l'âne, le chat sur le chien et le coq sur le chat.|Anjing naik ke atas keledai, kucing ke atas anjing, dan ayam jago ke atas kucing.
Then they all began to make music at the same time.|Dann begannen alle gleichzeitig, Musik zu machen.|Puis ils ont tous commencé à faire de la musique en même temps.|Lalu mereka semua mulai bermusik bersamaan.
It was so loud that the window broke.|Es war so laut, dass das Fenster zerbrach.|C'était si fort que la fenêtre s'est cassée.|Begitu kerasnya sampai jendelanya pecah.
+The robbers thought it was a ghost and ran away.|Die Räuber dachten, es sei ein Gespenst, und liefen weg.|Les voleurs ont cru que c'était un fantôme et ils sont partis en courant.|Para perampok mengira itu hantu dan lari.
The four friends sat down at the table and ate everything.|Die vier Freunde setzten sich an den Tisch und aßen alles auf.|Les quatre amis se sont assis à la table et ont tout mangé.|Keempat sahabat itu duduk di meja dan menghabiskan semuanya.
+They liked the house so much that they stayed there.|Das Haus gefiel ihnen so gut, dass sie dort blieben.|La maison leur plaisait tellement qu'ils y sont restés.|Mereka sangat suka rumah itu sampai menetap di sana.
They never arrived in Bremen, but they did not need it any more.|Sie kamen nie in Bremen an, aber sie brauchten es auch nicht mehr.|Ils ne sont jamais arrivés à Brême, mais ils n'en avaient plus besoin.|Mereka tidak pernah sampai di Bremen, tetapi mereka memang sudah tidak membutuhkannya.`);

T('kucing','cerita',3,'dongeng','Perrault',`
Puss in Boots|Der gestiefelte Kater|Le Chat botté|Kucing Bersepatu Bot
When the old miller died, his youngest son inherited nothing but a cat.|Als der alte Müller starb, erbte sein jüngster Sohn nichts als einen Kater.|Quand le vieux meunier est mort, son plus jeune fils n'a hérité que d'un chat.|Ketika tukang giling tua itu meninggal, putra bungsunya hanya mewarisi seekor kucing.
"What can I do with a cat?" he sighed.|„Was soll ich mit einem Kater anfangen?“, seufzte er.|« Que puis-je faire d'un chat ? » a-t-il soupiré.|"Apa yang bisa kulakukan dengan seekor kucing?" keluhnya.
"Give me a bag and a pair of boots, and you will see," answered the cat.|„Gib mir einen Sack und ein Paar Stiefel, dann wirst du es sehen“, antwortete der Kater.|« Donnez-moi un sac et une paire de bottes, et vous verrez », a répondu le chat.|"Beri aku sebuah karung dan sepasang sepatu bot, nanti kau lihat sendiri," jawab si kucing.
+The cat caught a rabbit and brought it to the king.|Der Kater fing ein Kaninchen und brachte es dem König.|Le chat a attrapé un lapin et l'a apporté au roi.|Si kucing menangkap seekor kelinci dan membawanya kepada raja.
"This is a present from my master, the Marquis of Carabas," he explained.|„Das ist ein Geschenk von meinem Herrn, dem Marquis von Carabas“, erklärte er.|« C'est un cadeau de mon maître, le marquis de Carabas », a-t-il expliqué.|"Ini hadiah dari tuanku, Marquis dari Carabas," jelasnya.
Of course, he had simply invented this name.|Diesen Namen hatte er natürlich einfach erfunden.|Bien sûr, il avait simplement inventé ce nom.|Tentu saja, nama itu cuma karangannya.
For several months he kept bringing presents, and the king became curious.|Mehrere Monate lang brachte er immer wieder Geschenke, und der König wurde neugierig.|Pendant plusieurs mois, il a continué à apporter des cadeaux, et le roi est devenu curieux.|Berbulan-bulan ia terus membawa hadiah, dan raja pun menjadi penasaran.
+One day the cat learned that the king would drive along the river with his daughter.|Eines Tages erfuhr der Kater, dass der König mit seiner Tochter am Fluss entlangfahren würde.|Un jour, le chat a appris que le roi allait passer au bord de la rivière avec sa fille.|Suatu hari si kucing mendengar bahwa raja akan lewat di tepi sungai bersama putrinya.
"Go swimming, and leave the rest to me," he told his master.|„Geh schwimmen und überlass mir den Rest“, sagte er zu seinem Herrn.|« Allez nager et laissez-moi faire le reste », a-t-il dit à son maître.|"Berenanglah, sisanya serahkan padaku," katanya kepada tuannya.
When the king arrived, the cat shouted: "Help! Thieves have stolen my master's clothes!"|Als der König ankam, rief der Kater: „Hilfe! Diebe haben die Kleider meines Herrn gestohlen!“|Quand le roi est arrivé, le chat a crié : « Au secours ! Des voleurs ont pris les vêtements de mon maître ! »|Ketika raja tiba, si kucing berteriak, "Tolong! Pencuri mengambil pakaian tuanku!"
The king gave the young man elegant clothes and invited him into the carriage.|Der König schenkte dem jungen Mann elegante Kleider und lud ihn in die Kutsche ein.|Le roi a offert au jeune homme des vêtements élégants et l'a invité dans son carrosse.|Raja memberi pemuda itu pakaian yang indah dan mengajaknya naik kereta kuda.
+Meanwhile, the cat hurried to a castle that belonged to a dangerous ogre.|Inzwischen eilte der Kater zu einem Schloss, das einem gefährlichen Menschenfresser gehörte.|Pendant ce temps, le chat a couru vers un château qui appartenait à un ogre dangereux.|Sementara itu, si kucing bergegas ke istana milik seorang raksasa yang berbahaya.
"People say that you can turn into a lion," said the cat politely.|„Man sagt, dass Sie sich in einen Löwen verwandeln können“, sagte der Kater höflich.|« On dit que vous pouvez vous transformer en lion », a dit poliment le chat.|"Kata orang, Anda bisa berubah menjadi singa," kata si kucing dengan sopan.
"But a tiny mouse is surely impossible for someone so big."|„Aber eine winzige Maus ist für jemanden, der so groß ist, sicher unmöglich.“|« Mais une souris minuscule, c'est sûrement impossible pour quelqu'un d'aussi grand. »|"Tapi menjadi tikus mungil pasti mustahil untuk orang sebesar Anda."
"Impossible?" cried the ogre, and in a second he was a mouse.|„Unmöglich?“, rief der Menschenfresser, und in einer Sekunde war er eine Maus.|« Impossible ? » a crié l'ogre, et en une seconde il était une souris.|"Mustahil?" teriak raksasa itu, dan dalam sedetik ia menjadi tikus.
The cat ate him immediately.|Der Kater fraß ihn sofort.|Le chat l'a mangé immédiatement.|Si kucing langsung memakannya.
+When the carriage reached the castle, the cat was already standing at the gate.|Als die Kutsche das Schloss erreichte, stand der Kater schon am Tor.|Quand le carrosse a atteint le château, le chat était déjà devant la porte.|Ketika kereta sampai di istana, si kucing sudah berdiri di gerbang.
"Welcome to the castle of the Marquis of Carabas!"|„Willkommen im Schloss des Marquis von Carabas!“|« Bienvenue au château du marquis de Carabas ! »|"Selamat datang di istana Marquis dari Carabas!"
The princess fell in love with the young man, and they married the same year.|Die Prinzessin verliebte sich in den jungen Mann, und sie heirateten noch im selben Jahr.|La princesse est tombée amoureuse du jeune homme, et ils se sont mariés la même année.|Sang putri jatuh cinta kepada pemuda itu, dan mereka menikah tahun itu juga.
From then on, the cat hunted mice only for fun.|Von da an jagte der Kater Mäuse nur noch zum Spaß.|Depuis ce jour, le chat n'a chassé les souris que pour s'amuser.|Sejak itu, si kucing memburu tikus hanya untuk bersenang-senang.`);

T('kaisar','cerita',3,'dongeng','Andersen',`
The Emperor's New Clothes|Des Kaisers neue Kleider|Les Habits neufs de l'empereur|Baju Baru Sang Kaisar
Many years ago there lived an emperor who cared only about beautiful clothes.|Vor vielen Jahren lebte ein Kaiser, der sich nur für schöne Kleider interessierte.|Il y a bien longtemps vivait un empereur qui ne s'intéressait qu'aux beaux habits.|Bertahun-tahun lalu hiduplah seorang kaisar yang hanya peduli pada baju indah.
One day two strangers came to the city and said they were weavers.|Eines Tages kamen zwei Fremde in die Stadt und behaupteten, sie seien Weber.|Un jour, deux étrangers sont arrivés en ville et ont dit qu'ils étaient tisserands.|Suatu hari dua orang asing datang ke kota dan mengaku sebagai penenun.
"Our cloth is magical," they claimed.|„Unser Stoff ist magisch“, erklärten sie.|« Notre tissu est magique », ont-ils affirmé.|"Kain kami ajaib," kata mereka.
"Stupid people cannot see it."|„Dumme Menschen können ihn nicht sehen.“|« Les gens stupides ne peuvent pas le voir. »|"Orang bodoh tidak bisa melihatnya."
+The emperor paid them a lot of money at once.|Der Kaiser bezahlte ihnen sofort viel Geld.|L'empereur leur a tout de suite payé beaucoup d'argent.|Sang kaisar langsung membayar mereka banyak uang.
The two men sat at their empty looms and pretended to work until late at night.|Die zwei Männer saßen an ihren leeren Webstühlen und taten bis spät in die Nacht so, als ob sie arbeiteten.|Les deux hommes étaient assis devant leurs métiers vides et faisaient semblant de travailler jusque tard dans la nuit.|Kedua lelaki itu duduk di depan alat tenun yang kosong dan berpura-pura bekerja sampai larut malam.
+After a week, the emperor sent his old minister to look at the cloth.|Nach einer Woche schickte der Kaiser seinen alten Minister, um den Stoff anzusehen.|Après une semaine, l'empereur a envoyé son vieux ministre pour regarder le tissu.|Setelah seminggu, sang kaisar mengirim menterinya yang tua untuk melihat kain itu.
The minister saw nothing at all.|Der Minister sah überhaupt nichts.|Le ministre n'a rien vu du tout.|Menteri itu sama sekali tidak melihat apa-apa.
"Am I stupid?" he thought. "Nobody must know this!"|„Bin ich dumm?“, dachte er. „Das darf niemand wissen!“|« Suis-je stupide ? » a-t-il pensé. « Personne ne doit le savoir ! »|"Apakah aku bodoh?" pikirnya. "Tidak ada yang boleh tahu!"
So he told the emperor that the colours were wonderful.|Also erzählte er dem Kaiser, dass die Farben wunderbar seien.|Alors il a raconté à l'empereur que les couleurs étaient magnifiques.|Maka ia bercerita kepada kaisar bahwa warnanya luar biasa.
+Finally the clothes were ready, and the emperor undressed in front of the mirror.|Endlich waren die Kleider fertig, und der Kaiser zog sich vor dem Spiegel aus.|Enfin, les habits étaient prêts, et l'empereur s'est déshabillé devant le miroir.|Akhirnya baju itu selesai, dan sang kaisar membuka pakaiannya di depan cermin.
"They are as light as air," said the weavers.|„Sie sind so leicht wie Luft“, sagten die Weber.|« Ils sont aussi légers que l'air », ont dit les tisserands.|"Baju ini seringan udara," kata para penenun.
The emperor saw nothing either, but he nodded proudly.|Auch der Kaiser sah nichts, aber er nickte stolz.|L'empereur ne voyait rien non plus, mais il a fait oui de la tête avec fierté.|Sang kaisar juga tidak melihat apa-apa, tetapi ia mengangguk dengan bangga.
+Then he walked through the streets, and everyone admired his new clothes.|Dann ging er durch die Straßen, und alle bewunderten seine neuen Kleider.|Puis il a marché dans les rues, et tout le monde admirait ses nouveaux habits.|Lalu ia berjalan melewati jalan-jalan, dan semua orang mengagumi baju barunya.
Nobody wanted to look stupid.|Niemand wollte dumm wirken.|Personne ne voulait avoir l'air stupide.|Tidak ada yang mau terlihat bodoh.
"But he is not wearing anything!" said a small child suddenly.|„Aber er hat ja gar nichts an!“, sagte plötzlich ein kleines Kind.|« Mais il ne porte rien ! » a dit soudain un petit enfant.|"Tapi dia tidak memakai apa-apa!" kata seorang anak kecil tiba-tiba.
+First there was silence, then whispers, and in the end the whole crowd was laughing.|Zuerst war es still, dann wurde geflüstert, und am Ende lachte die ganze Menge.|D'abord il y a eu un silence, puis des murmures, et à la fin toute la foule riait.|Awalnya sunyi, lalu terdengar bisik-bisik, dan akhirnya seluruh kerumunan tertawa.
The emperor felt that they were right.|Der Kaiser spürte, dass sie recht hatten.|L'empereur sentait qu'ils avaient raison.|Sang kaisar merasa bahwa mereka benar.
But he held his head even higher and simply walked on.|Aber er hielt den Kopf noch höher und ging einfach weiter.|Mais il a levé la tête encore plus haut et a simplement continué à marcher.|Tetapi ia mengangkat kepalanya lebih tinggi lagi dan terus berjalan.`);

T('alice','cerita',3,'petualangan','Lewis Carroll',`
Alice and the Rabbit Hole|Alice und das Kaninchenloch|Alice et le Terrier du lapin|Alice dan Lubang Kelinci
It was a hot afternoon, and Alice was bored.|Es war ein heißer Nachmittag, und Alice langweilte sich.|C'était un après-midi très chaud, et Alice s'ennuyait.|Siang itu panas, dan Alice merasa bosan.
Her sister was reading a book without any pictures.|Ihre Schwester las ein Buch ohne Bilder.|Sa sœur lisait un livre sans images.|Kakaknya sedang membaca buku tanpa gambar.
Suddenly a white rabbit ran past and took a watch out of its pocket.|Plötzlich lief ein weißes Kaninchen vorbei und zog eine Uhr aus seiner Tasche.|Soudain, un lapin blanc est passé en courant et a sorti une montre de sa poche.|Tiba-tiba seekor kelinci putih berlari lewat dan mengeluarkan jam dari sakunya.
"I am going to be late!" it said to itself.|„Ich komme zu spät!“, sagte es zu sich selbst.|« Je vais être en retard ! » s'est-il dit.|"Aku akan terlambat!" katanya kepada dirinya sendiri.
+Alice had never seen a rabbit with a watch before.|Alice hatte noch nie ein Kaninchen mit einer Uhr gesehen.|Alice n'avait jamais vu de lapin avec une montre.|Alice belum pernah melihat kelinci yang punya jam.
Full of curiosity, she followed it into a large hole.|Voller Neugier folgte sie ihm in ein großes Loch.|Pleine de curiosité, elle l'a suivi dans un grand trou.|Penuh rasa ingin tahu, ia mengikutinya masuk ke lubang besar.
She did not think for a second about how she would get out again.|Sie dachte keine Sekunde daran, wie sie wieder herauskommen würde.|Elle n'a pas pensé une seconde à la façon dont elle allait en sortir.|Sedetik pun ia tidak memikirkan bagaimana nanti keluar lagi.
+She fell so slowly that she had time to look around.|Sie fiel so langsam, dass sie Zeit hatte, sich umzusehen.|Elle tombait si lentement qu'elle avait le temps de regarder autour d'elle.|Ia jatuh begitu pelan sehingga sempat melihat sekeliling.
There were shelves with books, maps and glasses along the walls.|An den Wänden gab es Regale mit Büchern, Karten und Gläsern.|Le long des murs, il y avait des étagères avec des livres, des cartes et des verres.|Di sepanjang dinding ada rak berisi buku, peta, dan gelas.
"Perhaps I will fall right through the earth," she thought.|„Vielleicht falle ich durch die ganze Erde hindurch“, dachte sie.|« Peut-être que je vais traverser toute la terre », a-t-elle pensé.|"Mungkin aku akan jatuh menembus bumi," pikirnya.
+At last she landed softly on a pile of dry leaves.|Endlich landete sie weich auf einem Haufen trockener Blätter.|Enfin, elle a atterri doucement sur un tas de feuilles sèches.|Akhirnya ia mendarat dengan lembut di atas tumpukan daun kering.
In front of her was a long hall with many doors, but all of them were locked.|Vor ihr lag ein langer Saal mit vielen Türen, aber alle waren verschlossen.|Devant elle, il y avait une longue salle avec beaucoup de portes, mais elles étaient toutes fermées à clé.|Di depannya ada lorong panjang dengan banyak pintu, tetapi semuanya terkunci.
On a glass table she discovered a tiny golden key.|Auf einem Glastisch entdeckte sie einen winzigen goldenen Schlüssel.|Sur une table en verre, elle a découvert une minuscule clé d'or.|Di atas meja kaca ia menemukan kunci emas yang mungil.
It opened a door that was not bigger than a book.|Er öffnete eine Tür, die nicht größer war als ein Buch.|Elle ouvrait une porte qui n'était pas plus grande qu'un livre.|Kunci itu membuka pintu yang tidak lebih besar dari sebuah buku.
+Behind it Alice saw the most beautiful garden of her life.|Dahinter sah Alice den schönsten Garten ihres Lebens.|Derrière, Alice a vu le plus beau jardin de sa vie.|Di baliknya Alice melihat taman terindah dalam hidupnya.
But how could she get in? She was much too big.|Aber wie konnte sie hineinkommen? Sie war viel zu groß.|Mais comment pouvait-elle entrer ? Elle était beaucoup trop grande.|Tapi bagaimana ia bisa masuk? Ia terlalu besar.
Then she noticed a little bottle with a label: DRINK ME.|Da bemerkte sie eine kleine Flasche mit einem Schild: TRINK MICH.|Alors elle a remarqué une petite bouteille avec une étiquette : BOIS-MOI.|Lalu ia melihat botol kecil dengan label: MINUM AKU.
+She was a careful girl, so she first checked whether it was poison.|Sie war ein vorsichtiges Mädchen, also prüfte sie zuerst, ob es Gift war.|C'était une fille prudente, alors elle a d'abord vérifié si c'était du poison.|Ia anak yang hati-hati, jadi ia memeriksa dulu apakah itu racun.
It tasted of cherry cake, pineapple and warm toast all at once.|Es schmeckte gleichzeitig nach Kirschkuchen, Ananas und warmem Toast.|Cela avait à la fois un goût de gâteau aux cerises, d'ananas et de pain grillé.|Rasanya seperti kue ceri, nanas, dan roti panggang hangat sekaligus.
"What a strange feeling!" said Alice, and she became smaller and smaller.|„Was für ein seltsames Gefühl!“, sagte Alice und wurde kleiner und kleiner.|« Quelle drôle de sensation ! » a dit Alice, et elle est devenue de plus en plus petite.|"Aneh sekali rasanya!" kata Alice, dan ia menjadi semakin kecil.
That was only the beginning of her adventure.|Das war erst der Anfang ihres Abenteuers.|Ce n'était que le début de son aventure.|Itu baru awal dari petualangannya.`);

T('dunia80','cerita',3,'petualangan','Jules Verne',`
Around the World in Eighty Days|In achtzig Tagen um die Welt|Le Tour du monde en quatre-vingts jours|Keliling Dunia dalam 80 Hari
Phileas Fogg was the most punctual man in London.|Phileas Fogg war der pünktlichste Mann in London.|Phileas Fogg était l'homme le plus ponctuel de Londres.|Phileas Fogg adalah orang paling tepat waktu di London.
Every day he left his house at exactly the same minute.|Jeden Tag verließ er sein Haus in genau derselben Minute.|Chaque jour, il quittait sa maison exactement à la même minute.|Setiap hari ia keluar rumah pada menit yang persis sama.
+One evening in 1872, his friends were discussing how small the world had become.|Eines Abends im Jahr 1872 diskutierten seine Freunde darüber, wie klein die Welt geworden war.|Un soir de 1872, ses amis discutaient : le monde était devenu bien petit.|Suatu malam pada tahun 1872, teman-temannya membahas betapa kecilnya dunia sekarang.
"Today you can travel around it in eighty days," said Fogg calmly.|„Heute kann man in achtzig Tagen um sie herumreisen“, sagte Fogg ruhig.|« Aujourd'hui, on peut en faire le tour en quatre-vingts jours », a dit Fogg calmement.|"Sekarang orang bisa mengelilinginya dalam delapan puluh hari," kata Fogg dengan tenang.
"Impossible!" shouted the others, and they bet half his fortune against him.|„Unmöglich!“, riefen die anderen und wetteten um die Hälfte seines Vermögens gegen ihn.|« Impossible ! » ont crié les autres, et ils ont parié contre lui la moitié de sa fortune.|"Mustahil!" teriak yang lain, dan mereka bertaruh melawannya sebesar separuh hartanya.
+The same night he took the train with his servant Passepartout.|Noch in derselben Nacht nahm er mit seinem Diener Passepartout den Zug.|La même nuit, il a pris le train avec son domestique Passepartout.|Malam itu juga ia naik kereta bersama pelayannya, Passepartout.
They crossed Europe, sailed through the Suez Canal and reached India.|Sie durchquerten Europa, fuhren durch den Suezkanal und erreichten Indien.|Ils ont traversé l'Europe, passé le canal de Suez et atteint l'Inde.|Mereka melintasi Eropa, berlayar lewat Terusan Suez, dan sampai di India.
There the railway suddenly ended in the middle of the jungle.|Dort endete die Eisenbahn plötzlich mitten im Dschungel.|Là, le chemin de fer s'arrêtait soudain au milieu de la jungle.|Di sana rel kereta tiba-tiba berakhir di tengah hutan.
"No problem," said Fogg, and he bought an elephant.|„Kein Problem“, sagte Fogg und kaufte einen Elefanten.|« Pas de problème », a dit Fogg, et il a acheté un éléphant.|"Tidak masalah," kata Fogg, lalu ia membeli seekor gajah.
+On the way they saved a young woman called Aouda, who travelled on with them.|Unterwegs retteten sie eine junge Frau namens Aouda, die mit ihnen weiterreiste.|En route, ils ont sauvé une jeune femme, Aouda, qui a continué le voyage avec eux.|Di perjalanan mereka menyelamatkan seorang perempuan muda bernama Aouda, yang lalu ikut bersama mereka.
But a detective called Fix was secretly following them.|Aber ein Detektiv namens Fix folgte ihnen heimlich.|Mais un détective appelé Fix les suivait en secret.|Tetapi seorang detektif bernama Fix diam-diam mengikuti mereka.
He believed that Fogg had robbed a bank.|Er glaubte, dass Fogg eine Bank ausgeraubt hatte.|Il croyait que Fogg avait volé une banque.|Ia yakin Fogg telah merampok bank.
+There were storms, missed ships and a train that was attacked in America.|Es gab Stürme, verpasste Schiffe und einen Zug, der in Amerika überfallen wurde.|Il y a eu des tempêtes, des bateaux manqués et un train attaqué en Amérique.|Ada badai, kapal yang terlewat, dan kereta yang diserang di Amerika.
Fogg never got angry; he simply looked for the next solution.|Fogg wurde nie wütend; er suchte einfach die nächste Lösung.|Fogg ne se mettait jamais en colère ; il cherchait simplement la prochaine solution.|Fogg tidak pernah marah; ia hanya mencari solusi berikutnya.
+When they finally returned to London, they were five minutes too late.|Als sie endlich nach London zurückkehrten, waren sie fünf Minuten zu spät.|Quand ils sont enfin rentrés à Londres, ils avaient cinq minutes de retard.|Ketika akhirnya kembali ke London, mereka terlambat lima menit.
Fogg had lost everything, but Aouda asked him to marry her.|Fogg hatte alles verloren, aber Aouda bat ihn, sie zu heiraten.|Fogg avait tout perdu, mais Aouda lui a demandé de l'épouser.|Fogg sudah kehilangan segalanya, tetapi Aouda memintanya menikah dengannya.
+The next day Passepartout ran in without breath.|Am nächsten Tag stürzte Passepartout atemlos herein.|Le lendemain, Passepartout est entré en courant, sans souffle.|Esok harinya Passepartout berlari masuk sambil terengah-engah.
"Today is Saturday, not Sunday!"|„Heute ist Samstag, nicht Sonntag!“|« Aujourd'hui, c'est samedi, pas dimanche ! »|"Hari ini Sabtu, bukan Minggu!"
They had always travelled east, towards the sun, and so they had won a whole day.|Sie waren immer nach Osten gereist, der Sonne entgegen, und hatten so einen ganzen Tag gewonnen.|Ils avaient toujours voyagé vers l'est, vers le soleil, et ils avaient ainsi gagné un jour entier.|Mereka selalu bepergian ke timur, menuju matahari, sehingga mereka mendapat satu hari penuh.
Fogg reached his friends with a few seconds to spare.|Fogg erreichte seine Freunde wenige Sekunden vor der Zeit.|Fogg a rejoint ses amis à quelques secondes de la fin.|Fogg sampai di tempat teman-temannya beberapa detik sebelum waktunya habis.
+He had won the bet, but the greatest prize of the journey was Aouda.|Er hatte die Wette gewonnen, aber der größte Preis der Reise war Aouda.|Il avait gagné le pari, mais le plus beau prix du voyage, c'était Aouda.|Ia memenangkan taruhan itu, tetapi hadiah terbesar dari perjalanannya adalah Aouda.`);
