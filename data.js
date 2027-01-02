// Treinos, planilha de corrida e contas.
import {moves} from './moves.js'
export const by=id=>moves.find(m=>m.id===id)
export const MUS={abs:'Abdômen',obl:'Oblíquos',flex:'Flexores do quadril',quad:'Coxa',ham:'Posterior',glu:'Glúteos',calf:'Panturrilha',add:'Adutores',delt:'Ombros',chest:'Peito',lat:'Costas',low:'Lombar',trap:'Trapézio e pescoço',absu:'Abdômen de cima',absd:'Abdômen de baixo',tri:'Tríceps',bic:'Bíceps',tib:'Canela'}
export const GRP={Pernas:['flex','quad','ham','glu','calf','add','tib'],Core:['abs','obl','low'],Superiores:['trap','delt','chest','lat','tri','bic']}
export const KIND={corrida:'Corrida',academia:'Academia',abs:'ABS',along:'Alongamento',base:'Canela e pé'}
const s=(id,n,r,f)=>f?{id,s:n,r,f}:{id,s:n,r}
export const sessions=[
 {id:'corpo',k:'along',n:'Corpo inteiro',tag:'O principal: do peito à panturrilha',img:'corpo',t:60,x:['inclina','peito','quadriceps','quadril','posterior','gluteo','borboleta','crianca','panturrilha']},
 {id:'acordar',k:'along',n:'Ao acordar',tag:'Leve, sem dobrar a coluna',img:'acordar',t:40,x:['tornozelo','inclina','peito','quadril','ponte','birddog']},
 {id:'diario',k:'along',n:'Soltar rápido',tag:'Quando só tem 4 minutos',img:'rapido',x:['quadril','avanco','rotacao','panturrilha','gatovaca']},
 {id:'pre',k:'along',n:'Pré-corrida em casa',tag:'Pra acordar o corpo antes de sair',img:'pre',x:['tornozelo','panturrilha','quadril','avanco','afundo']},
 {id:'pos',k:'along',n:'Pós-corrida',tag:'Baixar o ritmo',img:'pos',t:60,x:['panturrilha','posterior','quadriceps','gluteo','crianca']},
 {id:'absini',k:'abs',n:'ABS pra começar',tag:'Sem aparelho e sem pressa',img:'crunch',v:2,t:30,x:['birddog','crunch','pranchareta','ponte']},
 {id:'absleve',k:'abs',n:'ABS leve',tag:'Pra fazer entre os dias fortes',img:'abs',v:2,x:['deadbug','birddog','pranchareta','joelhos']},
 {id:'abscasa',k:'abs',n:'ABS forte em casa',tag:'Só o chão, 3 voltas',img:'prancha',v:3,x:['crunch','extensao','pranchalat','joelhos','prancha']},
 {id:'abspesado',k:'abs',n:'ABS na polia',tag:'Na academia, com carga',img:'cabo',serie:1,x:[s('polia',3,12),s('rotpolia',3,12),s('polianpe',3,12),s('obliquo',3,12)]},
 {id:'core',k:'abs',n:'Core de corredor',tag:'Tronco firme no fim da prova',img:'obliquo',v:2,x:['copenhagen','deadbug','kick','prancha','ponte']},
 {id:'canela',k:'base',n:'Canela e pé forte',tag:'Os 6 exercícios contra canelite',img:'canela',v:2,x:['tibpost','walldrill','tibant','soleo','fibulares','tibial']},
 {id:'superiores',k:'academia',n:'Superiores',tag:'Peito, costas e braços',img:'superiores',serie:1,x:[s('supino',4,10),s('remada',4,10),s('desenvolvimento',3,10),s('puxada',3,10),s('elevacao',3,12),s('rosca',3,12),s('triceps',3,12)]},
 {id:'pernas',k:'academia',n:'Pernas',tag:'Coxa, posterior e glúteo',img:'pernas',serie:1,x:[s('agachabarra',4,10),s('terra',4,10),s('bulgarop',3,10),s('lateral',3,8),s('ponte',3,15),s('plantar',3,20)]},
 {id:'completo',k:'academia',n:'Corpo todo com peso',tag:'Quando a semana aperta',img:'ginasio',serie:1,x:[s('goblet',3,10),s('supino',3,10),s('remada',3,10),s('terra',3,10),s('desenvolvimento',2,10),s('flexao',2,12)]},
 {id:'forca',k:'academia',n:'Força pra correr',tag:'Joelho e quadril fortes',img:'corrida',serie:1,x:[s('bulgaro',3,8),s('subida',3,10),s('copenhagen',3,8),s('plantar',3,20),s('tibial',3,20)]},
 {id:'pernacorre',k:'academia',cr:1,n:'Perna de corredor',tag:'Uma perna de cada vez, com peso',img:'corrida',serie:1,rest:90,x:[s('gobletcalc',4,10),s('stiffapoio',3,8),s('bulgarop',3,8),s('isoafundo',2,30),s('pantuni',3,12)]},
 {id:'pernapesada',k:'academia',n:'Perna curta e pesada',tag:'Poucas séries, carga alta, 2 vezes na semana',img:'pernas',serie:1,rest:150,x:[s('hack',1,8,'5 a 8'),s('stiffbarra',1,8,'5 a 8'),s('adutora',2,8,'5 a 8'),s('flexora',2,8,'5 a 8'),s('extensora',2,8,'6 a 8'),s('pantdupla',2,8,'6 a 8')],av:'Cada série aqui vai quase no limite. Antes do hack, do stiff e da adutora, faça 2 ou 3 séries leves subindo o peso.'},
 {id:'tecnica',k:'along',cr:1,n:'Passada: puxa e pisa',tag:'Aprender a pisar embaixo do quadril',img:'pre',v:3,t:60,x:['puxapasso','soldadinho'],av:'Educativo de corrida, não alongamento. Faça logo antes de correr, num ritmo leve.'},
 {id:'educativos',k:'along',cr:1,n:'Educativos de corrida',tag:'Skips, pogo e joelho alto antes do primeiro km',img:'corrida',t:30,x:['skipa','pogo','skipb','passinho','joelhoalto','travaparede'],av:'Faça já no lugar da corrida, com uns 10 a 20 metros livres. Precisa de uma parede, poste ou muro só no último.'}]
/* rotinas do Pique: montadas a partir de estudos. lv: 0 começando, 1 já treina, 2 treino forte; fd: dias sugeridos de seg a dom; rest: descanso entre séries */
const E={uni:['Diamant e colegas, Int J Exerc Sci, 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8136577/'],ing:['Ingram e colegas, Sports Medicine, 2025','https://pubmed.ncbi.nlm.nih.gov/39614059/'],del:['Warneke e colegas, J Sport Health Sci, 2025','https://pubmed.ncbi.nlm.nih.gov/40513717/'],acsm:['ACSM, 2026','https://acsm.org/resistance-training-guidelines-update-2026/'],run:['Revisão em Sports Medicine Open, 2025','https://link.springer.com/article/10.1186/s40798-025-00859-0'],forca:['Llanos-Lagos e colegas, Sports Medicine, 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC11052887/'],core:['Hung e colegas, PLoS One, 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6407754'],pe:['Taddei e colegas, Am J Sports Med, 2020','https://pubmed.ncbi.nlm.nih.gov/33156692/']}
const R=(id,k,lv,n,tag,img,fd,o,x,why,ref)=>({id,k,lv,n,tag,img,fd,...o,x,why,ref:E[ref],novo:1})
sessions.push(
R('n-dez','along',0,'Corpo todo em 10 min','Um de cada parte, do pescoço à panturrilha','acordar','1010100',{t:40},['pescoco','ombro','peito','inclina','quadriceps','panturrilha','quadril','gatovaca','crianca','posterior','gluteo','borboleta'],'Passa por tudo em pouco tempo. O que faz a flexibilidade melhorar é o tempo somado na semana, então uma rotina curta que cabe no dia já conta.','ing'),
R('n-mesa','along',0,'Pausa do computador','Em pé, sem colchonete','lombar','1111100',{t:30},['pescoco','rotpescoco','ombro','peito','inclina','quadriceps'],'Solta pescoço, peito e quadril depois de horas sentado. Alongar diminui a rigidez, mas não conserta postura sozinho.','del'),
R('n-noite','along',0,'Fim do dia','Tudo no chão, devagar','corpo','0101010',{t:60},['crianca','gatovaca','rotacao','gluteo','borboleta','posterior'],'Ritmo lento e nada em pé, pra fechar o dia. Um minuto em cada posição ajuda a somar tempo de alongamento na semana.','ing'),
R('n-coluna','along',0,'Coluna solta','Dobrar, girar e abrir, sem pressa','crunch','1010100',{t:40},['gatovaca','crianca','rotacao','inclina','avanco','gluteo'],'Leva a coluna pra todos os lados, um movimento por vez. Evite fazer logo que acorda: de manhã cedo use a rotina "Ao acordar".','del'),
R('n-quadril','along',1,'Quadril destravado','Frente, lado e fundo do quadril','rapido','1010100',{v:2,t:40},['quadril','avanco','borboleta','gluteo','quadriceps','lateral'],'Duas voltas pra somar mais tempo no mesmo lugar. Quem é mais travado costuma ser quem mais ganha.','ing'),
R('n-pernas','along',1,'Pernas pesadas','Pra depois de um dia puxado','pos','0010010',{t:60},['panturrilha','soleowall','posterior','quadriceps','gluteo','borboleta'],'Dá sensação de alívio e solta a rigidez. Mas não acelera a recuperação do músculo, segundo um painel de 20 especialistas.','del'),
R('n-ombro','along',1,'Peito e ombros abertos','Bom pra depois do treino de braço','superiores','0101000',{v:2,t:40},['peito','ombro','inclina','crianca','rotpescoco'],'Duas voltas curtas na parte de cima do corpo, pra somar mais tempo em cada lado.','ing'),
R('n-aquece','along',1,'Aquecimento de corrida','Em movimento, 1 volta antes de sair','corrida','0000000',{t:30},['tornozelo','walldrill','quadril','avanco','afundo','lateral'],'Só movimento, nada parado. Em alguns estudos isso ajudou corredores amadores; a revisão mais recente não achou efeito claro na economia de corrida. Faça pra sair solto e use os primeiros minutos leves como aquecimento.','run'),
R('n-flex','along',2,'Flexibilidade de verdade','Mais tempo em cada músculo','corpo','1010100',{v:2,t:90},['posterior','quadriceps','gluteo','borboleta','panturrilha','peito'],'Numa revisão com 189 estudos, o ganho foi crescendo até uns 10 minutos por músculo na semana. Aqui o tempo é maior de propósito, e 3 dias já fazem diferença.','ing'),
R('n-absfacil','abs',0,'ABS sem forçar o pescoço','A cabeça fica sempre apoiada ou alinhada','prancha','1010100',{v:2,t:30},['deadbug','reverso','pranchareta','birddog','ponte'],'Nenhum exercício daqui puxa a cabeça pra cima. Bom pra quem sente mais o pescoço do que a barriga.','acsm'),
R('n-abs7','abs',0,'ABS de 7 minutos','8 exercícios, sem repetir','abs','1010100',{t:40},['crunch','reverso','bicicleta','pranchareta','calcanhar','climber','pranchalat','superman'],'Frente, lados e lombar em uma volta só. A mensagem da diretriz de 2026 é que constância vale mais que treino complicado.','acsm'),
R('n-pranchas','abs',1,'Só pranchas','Segurar firme, de frente e de lado','obliquo','0101010',{v:2,t:40},['pranchareta','pranchalat','prancha','kick','climber'],'O tronco trabalha segurando o corpo parado, que é o que ele faz quando você corre ou levanta peso.','core'),
R('n-abscorre','abs',1,'Core pra correr melhor','10 minutos, 3 vezes na semana','corrida','1010100',{v:3,t:30},['pranchareta','birddog','pranchalat','ponte','deadbug'],'Em universitários, treino de core 3 vezes na semana por 8 semanas melhorou a resistência do tronco e a economia de corrida.','core'),
R('n-abscarga','abs',1,'ABS com carga','Polia e chão no mesmo treino','cabo','0100100',{serie:1},[s('polia',3,12),s('rotpolia',3,12),s('elevpernas',3,12),s('pranchalat',3,10)],'Barriga também responde a carga. São 12 séries no treino; subindo o peso aos poucos, 2 dias na semana bastam.','acsm'),
R('n-abs20','abs',2,'ABS de 20 minutos','3 voltas, sem moleza','crunch','1000100',{v:3,t:40},['prancha','elevpernas','russo','climber','reverso','kick','bicicleta','pranchalat'],'Volume alto num dia só. Deixe pelo menos 2 dias até o próximo treino forte de ABS.','acsm'),
R('n-casa','academia',0,'Força em casa','Sem nenhum peso, 3 voltas','prancha','1010100',{v:3,t:40},['agachamento','flexao','afundo','ponte','superman','pranchareta'],'Peso do corpo em casa também dá força e músculo. O que conta é fazer com esforço de verdade e não faltar.','acsm'),
R('n-corpoa','academia',0,'Corpo todo A','Alterne com o B','ginasio','1000100',{serie:1,rest:90},[s('goblet',3,10),s('supino',3,10),s('remada',3,10),s('ponte',3,12),s('elevacao',2,12)],'Fazendo A e B na mesma semana, cada grupo grande trabalha pelo menos 2 vezes, que é a recomendação de 2026.','acsm'),
R('n-corpob','academia',0,'Corpo todo B','Alterne com o A','completo','0010000',{serie:1,rest:90},[s('terra',3,10),s('desenvolvimento',3,10),s('puxada',3,10),s('bulgarop',2,10),s('rosca',2,12),s('triceps',2,12)],'O par do A: pega posterior, costas e ombros por outro caminho. Junto com o A, cada grupo grande trabalha pelo menos 2 vezes.','acsm'),
R('n-empurra','academia',1,'Empurrar','Peito, ombro e tríceps','superiores','1001000',{serie:1,rest:90},[s('supino',4,10),s('desenvolvimento',3,10),s('flexao',3,12),s('elevacao',3,12),s('triceps',3,12)],'Junta os músculos que já trabalham juntos. Com 2 dias na semana, passa das 10 séries de peito que a diretriz sugere pra crescer.','acsm'),
R('n-puxa','academia',1,'Puxar','Costas e bíceps','lombar','0100100',{serie:1,rest:90},[s('puxada',4,10),s('remada',4,10),s('rosca',4,12),s('superman',3,12)],'O par do "Empurrar". São 8 séries de costas por dia, então 2 dias na semana já passam das 10 sugeridas pra crescer.','acsm'),
R('n-pernaforte','academia',2,'Pernas e glúteo','O dia mais pesado da semana','pernas','0010010',{serie:1,rest:90},[s('agachabarra',4,10),s('terra',4,10),s('bulgarop',3,10),s('ponte',4,15),s('lateral',3,10),s('plantar',3,20)],'Volume alto pra coxa, posterior e glúteo. Não coloque na véspera de tiro ou de corrida longa.','acsm'),
R('n-pesado','academia',2,'Força com carga alta','Poucas repetições, descanso longo','ginasio','1000100',{serie:1,rest:150},[s('agachabarra',3,5),s('supino',3,5),s('terra',3,6),s('remada',3,6)],'Pra ganhar força, a diretriz sugere 2 a 3 séries com cerca de 80% do seu máximo. Só faça com a técnica firme e alguém por perto nas séries pesadas.','acsm'),
R('n-corredor','academia',2,'Força pesada de corredor','2 vezes na semana, longe do tiro','corrida','0100100',{serie:1,rest:120},[s('agachabarra',3,6),s('bulgarop',3,8),s('terra',3,8),s('copenhagen',3,8),s('plantar',3,15)],'Uma revisão com 31 estudos viu que carga alta melhora um pouco a economia de corrida, em programas de 6 a 24 semanas.','forca'),
R('n-unilateral','academia',1,'Uma perna de cada vez','Pra corredor, com pouco peso','corrida','0100100',{serie:1,rest:75,cr:1},[s('agachabanco',3,8),s('stiffmao',3,8),s('afundo',3,10),s('copenhagen',3,8),s('pantuni',3,12)],'Correr é apoiar numa perna por vez, e aqui cada uma trabalha sozinha. Num estudo com 15 pessoas treinadas, o levantamento terra de uma perna ativou mais o posterior e o glúteo médio que o de duas. Isso mede ativação do músculo, não prova que evita lesão.','uni'),
R('n-canela','base',0,'Canela sem elástico','Só parede e chão, 2 voltas','canela','0101010',{v:2,t:40},['tornozelo','tibial','walldrill','soleo','alongtib'],'Fortalece a frente e o fundo da perna sem precisar de aparelho. Com dor na canela, pare de correr até passar.','pe'),
R('n-pe','base',1,'Pé e tornozelo de corredor','Com elástico, 3 dias na semana','pre','1010100',{v:2,t:40},['plantar','fibulares','tibpost','tibant','walldrill'],'Num estudo com 118 corredores, quem fortaleceu pé e tornozelo se machucou 2,4 vezes menos em um ano. Os exercícios do estudo não eram exatamente estes.','pe'))
/* corrida por momento: em casa, na hora, depois, e o que se faz nos outros dias */
const MO={casa:['pre','n-aquece'],hora:['educativos','tecnica'],pos:['pos'],forca:['pernacorre','n-unilateral','forca','n-corredor'],base:['canela','n-canela','n-pe','core','n-abscorre']}
for(const k in MO)for(const i of MO[k])sessions.find(s=>s.id===i).mo=k
for(const i of['forca','core','pre','pos','canela','n-aquece','n-abscorre','n-corredor','n-pe','n-canela'])sessions.find(s=>s.id===i).cr=1
/* por área: soltar (r-) e fortalecer (f-) */
const A=(id,n,img,soft,hard,warn)=>({id,n,img,soft,hard,warn})
export const areas=[
A('tibial','Canela','canela',['tornozelo','alongtib','soleowall','panturrilha'],['tibial','tibant','tibpost','soleo','fibulares'],'Com dor na canela, pare de correr até passar e fique só no "Soltar". Fortaleça quando a dor baixar. Dor num ponto fixo do osso, forte ou que piora: médico.'),
A('panturrilha','Panturrilha','canela',['panturrilha','soleowall','tornozelo','posterior'],['soleo','walldrill','plantar','tibial'],'Dor súbita como uma pedrada, ou panturrilha inchada, quente e vermelha: não alongue e procure atendimento.'),
A('pe','Pé e tornozelo','pre',['tornozelo','alongtib','soleowall','panturrilha'],['plantar','fibulares','tibpost','walldrill'],'Se torceu e não consegue apoiar o pé, não faça. Procure atendimento.'),
A('joelho','Joelho','rapido',['quadriceps','posterior','quadril','panturrilha'],['ponte','afundo','subida','tibial'],'Se o joelho travou, inchou ou falseia, procure um médico antes de treinar.'),
A('coxa','Frente da coxa','rapido',['quadriceps','quadril','avanco'],['agachamento','afundo','subida'],'Fisgada forte no meio da corrida: descanse e não alongue nos primeiros dias.'),
A('atras','Posterior da coxa','corpo',['posterior','gluteo','panturrilha','rotacao'],['ponte','superman','birddog'],'Fisgada forte ou roxo atrás da coxa: não alongue nos primeiros dias.'),
A('quadril','Quadril','rapido',['quadril','avanco','quadriceps','gluteo'],['ponte','afundo','birddog'],'Dor na virilha que não passa em 2 semanas merece avaliação.'),
A('gluteo','Glúteo','corpo',['gluteo','rotacao','quadril','posterior'],['ponte','bulgaro','superman'],'Dor que desce pela perna com formigamento ou fraqueza: procure um médico.'),
A('interna','Parte interna','rapido',['borboleta','lateral','quadril'],['copenhagen','lateral','ponte'],'Fisgada na virilha: descanse alguns dias antes de alongar.'),
A('lombar','Lombar','lombar',['gatovaca','crianca','rotacao','gluteo'],['birddog','ponte','pranchalat','superman'],'Dormência entre as pernas, perda de força ou dificuldade pra urinar: pronto-socorro.'),
A('costas','Costas','lombar',['gatovaca','crianca','avanco','inclina','ombro'],['superman','birddog','flexao'],'Dor nas costas com falta de ar ou aperto no peito: pronto-socorro.'),
A('ombro','Peito e ombros','superiores',['peito','ombro','crianca','inclina'],['flexao','prancha','superman'],'Se não consegue levantar o braço depois de uma queda, procure atendimento.'),
A('pescoco','Pescoço','lombar',['pescoco','rotpescoco','ombro','peito'],null,'Dor que desce pelo braço com formigamento, ou pescoço duro com febre: procure atendimento.')]
for(const a of areas){sessions.push({id:'r-'+a.id,area:a.id,k:'along',n:a.n,tag:'Soltar e alongar',img:a.img,x:a.soft});if(a.hard)sessions.push({id:'f-'+a.id,area:a.id,k:'base',n:a.n+' forte',tag:'Fortalecer',img:a.img,v:2,x:a.hard})}
/* ABS por parte */
export const zones5=[
['z-cima','ABS de cima','A subida curta do tronco pega mais aqui','crunch',['crunch','calcanhar','joelhos','pranchareta']],
['z-baixo','ABS de baixo','Quem se mexe são as pernas e o quadril','abs',['elevpernas','reverso','extensao','climber']],
['z-lado','Oblíquos','As laterais: girar, inclinar e segurar','obliquo',['bicicleta','russo','pranchalat','calcanhar','kick']],
['z-fundo','Core profundo','Segurar firme sem mexer a coluna','prancha',['deadbug','birddog','pranchareta','prancha']],
['z-tras','Lombar','A parte de trás, que quase todo mundo esquece','lombar',['superman','birddog','ponte','pranchalat']],
['z-tudo','ABS completo','Um de cada parte','abs',['crunch','elevpernas','bicicleta','pranchalat','superman']]]
for(const z of zones5)sessions.push({id:z[0],zone:1,k:'abs',n:z[1],tag:z[2],img:z[3],v:2,x:z[4]})
/* planos de casa: linhas de seg a dom */
const GYM=[['superiores','1000000'],['pernas','0010000'],['completo','0000100']]
export const LEVELS=[
 {n:'Começando',d:'Menos de 6 meses de treino, ou voltando agora',r:[['corpo','1010100'],['absini','0101000'],['canela','0100010']],w:'3 dias de alongamento e 2 de ABS. O corpo ganha muito saindo do zero, e sobra dia pra recuperar.'},
 {n:'Já treino',d:'Treina toda semana há mais de 6 meses',r:[['acordar','1111111'],['corpo','1010101'],['abscasa','1010100'],['canela','0101010']],w:'4 dias de corpo inteiro, 3 de ABS forte com um dia livre entre eles, e 5 minutos ao acordar.'},
 {n:'Treino forte',d:'Treina quase todo dia e já aguenta volume',r:[['acordar','1111111'],['corpo','1111101'],['abscasa','1010100'],['absleve','0101010'],['canela','0101010']],w:'ABS 6 dias, mas alternando forte e leve, com o domingo livre. Alongamento espalhado pra somar mais minutos.'}]
export const preset=(l,keep)=>({lvl:l,rows:[...LEVELS[l].r.map(([s,d])=>({s,d:[...d].map(Number)})),...(keep||GYM.map(([s,d])=>({s,d:[...d].map(Number)})))]})
export const FACTS=[
 ['Dá pra treinar só o ABS de baixo?','Dá pra puxar mais pra lá, não isolar.','O reto abdominal é um músculo só, de cima a baixo. Um estudo com ultrassom em 2023 viu que ele encurta e engrossa em todos os exercícios testados, com mais trabalho perto de onde está a carga: subir o tronco puxa mais em cima, subir as pernas puxa mais embaixo. Por isso vale fazer os dois. O core tem outras partes: os oblíquos nas laterais, o transverso no fundo e a lombar atrás.','Gomirato e Grenier, Int J Exerc Sci, 2023','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10824285/'],
 ['Precisa alongar todo dia?','Não precisa, mas pode.','Uma revisão com 189 estudos viu que o que manda é o total: a flexibilidade parou de melhorar depois de 4 minutos por músculo em uma sessão, ou 10 minutos por músculo na semana. Dividir em 3 ou em 7 dias deu na mesma. Fazer todo dia ajuda a somar esse tempo sem sessões longas.','Ingram e colegas, Sports Medicine, 2025','https://pubmed.ncbi.nlm.nih.gov/39614059/'],
 ['Muda se eu sou mais treinado?','No alongamento, quase nada. No ABS, sim.','Na mesma revisão, idade, sexo e nível de treino não mudaram o ganho. Quem é mais travado ganhou mais. Já em força, quem está começando evolui com pouco, e quem é treinado precisa de mais séries e de dias fortes separados. Os números de dias de cada plano são a nossa sugestão em cima disso.','Ingram e colegas, 2025, e ACSM, 2026','https://acsm.org/resistance-training-guidelines-update-2026/'],
 ['Alongar logo que acordo?','Pode, leve. Deixe a flexão de coluna pra depois.','De noite os discos da coluna enchem de líquido e ela acorda mais rígida. Num estudo com 85 pessoas com dor lombar que ia e voltava, evitar dobrar a coluna de manhã cedo reduziu a dor. Por isso o "Ao acordar" não tem abdominal nem mão no pé. Deixe o ABS pra pelo menos 1 hora depois.','Snook e colegas, Spine, 1998','https://pubmed.ncbi.nlm.nih.gov/9854759/'],
 ['ABS todo dia faz mal?','Leve, pode. Forte, melhor alternar.','A recomendação de 2026 do colégio americano de medicina do esporte é treinar cada grupo muscular pelo menos 2 vezes na semana, com cerca de 10 séries semanais pra crescer. Em atletas, sessões de tronco de até 30 minutos renderam mais. Em universitários, 3 por semana durante 8 semanas melhoraram a resistência do core e a economia de corrida.','ACSM, 2026, e Hung e colegas, PLoS One, 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6407754'],
 ['Alongar evita lesão?','Sozinho, não.','Um painel de 20 especialistas concluiu que alongar melhora a amplitude e reduz a rigidez, mas não serve como prevenção geral de lesão, não corrige postura e não acelera a recuperação depois do treino.','Warneke e colegas, J Sport Health Sci, 2025','https://pubmed.ncbi.nlm.nih.gov/40513717/'],
 ['E a canelite?','Fortalecer pé e tornozelo promete mais que alongar.','Uma revisão de 2025 não achou prova de que alongamento parado previna canelite. Já num estudo com 118 corredores, quem fortaleceu pé e tornozelo se machucou 2,4 vezes menos em um ano. O estudo olhou lesões de corrida em geral, não só canelite. Dor num ponto fixo do osso, ou que não passa, é caso de médico.','Taddei e colegas, Am J Sports Med, 2020, e Gait Posture, 2025','https://pubmed.ncbi.nlm.nih.gov/33156692/']]
export const xid=x=>x.id||x
/* o que precisa pra fazer: peso, elástico, máquina ou só o corpo. c: p peso, e elástico, l livre */
export const carga=id=>{const m=by(id),t=q=>m.props.includes(q);return t('hack')||t('almof')||t('rolete')?['Com peso: máquina','p']:t('cable')?['Com peso: polia','p']:t('barra')?['Com peso: barra','p']:t('db')&&!m.mao?['Com peso: halteres','p']:t('db')||t('gob')?['Com peso: 1 halter','p']:t('band')?['Com elástico','e']:t('plate')?['Peso opcional','l']:['Sem peso','l']}
const COISA=[['barra','barra'],['hack','máquina hack'],['almof','máquina adutora'],['cable','polia'],['gob','1 halter'],['band','elástico'],['cunha','2 anilhas'],['degrau','degrau'],['apoio','um apoio firme']]
export const precisa=S=>{const o=new Set,ids=[...new Set(S.x.map(xid))].map(by);for(const m of ids){const t=q=>m.props.includes(q);if(t('db'))o.add(m.mao?'1 halter':'halteres');if(t('rolete'))o.add(m.rol>0?'cadeira extensora':'mesa flexora');for(const[k,n]of COISA)if(t(k))o.add(n);if(['bench','step','box','flatbench'].some(t))o.add('banco');if(t('wall')||t('backwall'))o.add('parede');if(['mat','long','wide'].some(t)&&!t('band'))o.add('colchonete')}if(o.has('halteres'))o.delete('1 halter');return[...o]}
/* mesmo exercício do mais fácil ao mais difícil: a pessoa escolhe a versão em cada treino */
export const FAM=[['stiffapoio','stiffmao','stiffuni'],['afundo','bulgaro','bulgarop'],['agachamento','goblet','gobletcalc','agachabarra'],['subida','agachabanco'],['pantdupla','pantuni'],['terra','stiffbarra'],['pranchareta','prancha']]
export const fam=id=>FAM.find(f=>f.includes(id))
/* pra que serve, em poucas palavras */
export const PRA={quadril:'Soltar a frente do quadril',bulgaro:'Força e equilíbrio de uma perna',panturrilha:'Soltar a panturrilha',deadbug:'Firmar o tronco sem forçar a lombar',extensao:'Força na barriga',prancha:'Tronco firme com movimento',polia:'Barriga forte com carga',rotacao:'Soltar a lombar',kick:'Tronco firme girando',rotpolia:'Força pra girar o tronco',afundo:'Fortalecer joelho e quadril',lateral:'Força e abertura na virilha',subida:'Força pra subida e escada',avanco:'Soltar quadril e coluna',tornozelo:'Acordar o tornozelo antes de correr',plantar:'Fortalecer a panturrilha',tibial:'Fortalecer a canela',copenhagen:'Proteger a virilha',joelhos:'Resistência da barriga',polianpe:'Barriga forte com carga',obliquo:'Força nas laterais',agachamento:'Aprender o movimento e fortalecer',terra:'Força no posterior e glúteo',ponte:'Ativar o glúteo',flexao:'Força no peito sem aparelho',supino:'Força no peito',remada:'Força nas costas',puxada:'Costas mais largas',desenvolvimento:'Força nos ombros',elevacao:'Ombro mais largo',rosca:'Força no bíceps',triceps:'Força no tríceps',tibpost:'Sustentar o arco do pé',walldrill:'Panturrilha na posição de corrida',tibant:'Fortalecer a canela',soleo:'Sustentar a passada em corrida longa',fibulares:'Firmar o tornozelo',gatovaca:'Soltar a coluna',crianca:'Relaxar costas e lombar',posterior:'Soltar atrás da coxa',gluteo:'Soltar o glúteo',quadriceps:'Soltar a frente da coxa',borboleta:'Soltar a virilha',peito:'Abrir o peito depois do computador',inclina:'Soltar a lateral do tronco',birddog:'Estabilizar a lombar',pranchareta:'Tronco firme',pranchalat:'Firmar quadril e lateral',crunch:'Força na barriga, parte de cima',pescoco:'Aliviar tensão no pescoço',rotpescoco:'Ganhar giro no pescoço',ombro:'Soltar atrás do ombro',alongtib:'Soltar a canela',soleowall:'Soltar a panturrilha de baixo',elevpernas:'Força na barriga, parte de baixo',reverso:'Barriga de baixo sem forçar o pescoço',climber:'Tronco firme com fôlego',bicicleta:'Barriga e laterais juntas',russo:'Força pra girar o tronco',calcanhar:'Laterais da barriga',superman:'Fortalecer a lombar',
agachabarra:'Ganhar força com carga alta',goblet:'Agachar com peso e boa postura',gobletcalc:'Coxa forte e joelho preparado',agachabanco:'Força de uma perna, como na corrida',stiffapoio:'Posterior forte, com equilíbrio fácil',stiffmao:'Posterior forte, com a mão ajudando',stiffuni:'Força e equilíbrio avançado',bulgarop:'Força de uma perna com carga',isoafundo:'Aguentar a posição da passada',pantuni:'Panturrilha forte pra correr',pantdupla:'Panturrilha forte',hack:'Coxa forte com as costas apoiadas',stiffbarra:'Posterior forte com carga alta',adutora:'Fortalecer a virilha',flexora:'Isolar o posterior da coxa',extensora:'Isolar a frente da coxa',skipa:'Coordenar joelho, braço e pisada',pogo:'Deixar o pé rápido e elástico',skipb:'Aprender a puxar o pé pra baixo',passinho:'Acordar o tornozelo e achar o ritmo',joelhoalto:'Subir a frequência antes de correr',travaparede:'Firmar o quadril no apoio',puxapasso:'Pisar mais perto do quadril',soldadinho:'Passada mais eficiente'}
/* tipos de treino: cada um tem uma cor. sub: as partes de dentro; x aponta pra outro tipo */
const PER=['quad','ham','glu','calf','add','tib','flex']
export const grupo=S=>{const h=loadOf(S);let a=0,b=0;for(const k in h)PER.includes(k)?a+=h[k]:b+=h[k];const q=a/(a+b||1);return q>.68?'perna':q<.32?'tronco':'todo'}
export const WORK=40,REST=60
export let PREP=10
export const setPrep=n=>PREP=n
/* onde o corpo fica em cada exercício: mudou de lugar ou de equipamento, o preparo dobra (até 20 s) */
export const lugar=id=>{const m=by(id),p=m.props||[];if(m.lug)return m.lug;const t=q=>p.includes(q);return t('cable')?'na polia':t('flatbench')?'no banco, com halteres':t('db')?'em pé, com halteres':t('box')?'sentado, com o elástico':t('band')?'no chão, com o elástico':t('plate')&&!t('mat')?'com a anilha':t('step')?'em pé, no banco':t('bench')?'no banco':t('wall')||t('backwall')?'em pé, na parede':t('mat')||t('long')||t('wide')?'no colchonete':'em pé'}
export const preparo=troca=>troca?Math.max(PREP,Math.min(20,PREP*2)):PREP
const trocas=S=>{const x=[...Array(S.v||1)].flatMap(()=>S.x).map(q=>lugar(xid(q)));return x.filter((l,i)=>i&&l!==x[i-1]).length}
export const sMin=S=>S.serie?Math.round(S.x.reduce((a,x)=>a+x.s,0)*(.75+(S.rest||REST)/60)):Math.ceil((S.x.length*(S.v||1)*((S.t||WORK)+PREP)+trocas(S)*(preparo(1)-PREP))/60)
export const strip=k=>k.replace(/[LR]$/,'')
const FOC={tibial:{tib:1},panturrilha:{calf:1},pe:{},joelho:{quad:.6},coxa:{quad:1},atras:{ham:1},quadril:{flex:1},gluteo:{glu:1},interna:{add:1},lombar:{low:1},costas:{lat:1,trap:.7},ombro:{chest:1,delt:1},pescoco:{trap:1},'z-cima':{absu:1},'z-baixo':{absd:1},'z-lado':{obl:1},'z-tras':{low:1}}
export const BACK=['panturrilha','atras','gluteo','lombar','costas','pescoco','z-tras']
export const hotOf=S=>{const o={};S.x.forEach(x=>{const h=by(xid(x)).hot;for(const k in h)o[strip(k)]=(o[strip(k)]||0)+h[k]});const m=Math.max(...Object.values(o),1);for(const k in o)o[k]=Math.min(1,Math.pow(o[k]/m,.8));const f=FOC[S.area||S.id];if(f){for(const k in o)o[k]*=.45;Object.assign(o,f)}if(S.area==='pe')o.pe=1;if(S.area==='joelho')o.joelho=1;return o}
export const serT=x=>{const m=by(xid(x));return`${x.s} ${x.s===1?'série':'séries'} de ${x.f||x.r}${m.seg?' segundos':''}${m.side?' por lado':''}`}
export const names=h=>{const o={};for(const k in h){const n=strip(k);o[n]=Math.max(o[n]||0,h[k])}if(o.abs){delete o.absu;delete o.absd}return Object.entries(o).filter(a=>a[1]>.22).sort((a,b)=>b[1]-a[1]).map(a=>MUS[a[0]]).filter(Boolean)}
export function loadOf(S,done){const o={};S.x.forEach((x,i)=>{const n=done?done[i]:(x.s||1);if(!n)return;const h={...by(xid(x)).hot};if(h.absu||h.absd){h.abs=Math.max(h.absu||0,h.absd||0,h.abs||0);delete h.absu;delete h.absd}for(const k in h)o[strip(k)]=(o[strip(k)]||0)+h[k]*n});return o}
export const runLoad=km=>({calf:km*.55,quad:km*.45,ham:km*.4,glu:km*.4,tib:km*.25,flex:km*.2})

/* datas */
export const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
export const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)}
export const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x}
export const monday=d=>{const x=new Date(d);x.setHours(12,0,0,0);return add(x,-(x.getDay()+6)%7)}
export const diff=(a,b)=>Math.round((b-a)/864e5)
export const DIA=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'],MES='jan fev mar abr mai jun jul ago set out nov dez'.split(' ')
export const br=(n,c=1)=>n.toLocaleString('pt-BR',{maximumFractionDigits:c})
export const tm=s=>{s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`}
export const secs=t=>{const p=String(t).split(':').map(Number);if(p.some(isNaN)||!p.length)return 0;return p.length===3?p[0]*3600+p[1]*60+p[2]:p.length===2?p[0]*60+p[1]:p[0]*60}

/* planilha */
export const DIST={5:'5 km',10:'10 km',21.1:'21 km',42.2:'42 km'}
export function zones(c){const p=c.t5/5;return[['Leve',p*1.22,p*1.34,'Dá pra conversar'],['Longo',p*1.2,p*1.3,'Constante, sem pressa'],['Ritmo',p*1.05,p*1.09,'Forte, mas controlado'],['Tiros',p*.96,p*1,'Bem forte, com pausa']]}
export const predict=(c,d=c.dist)=>c.t5*Math.pow(d/5,1.06)
const RUN={3:[1,3,6],4:[1,3,5,6],5:[1,2,3,5,6]}
export function plan(c){
  const st=dt(c.start),race=dt(c.date),W=Math.max(2,Math.min(30,Math.floor(diff(st,race)/7)+1)),taper=W>10?2:1
  const pl={5:9,10:14,21.1:19,42.2:32}[c.dist],cap={5:32,10:42,21.1:56,42.2:72}[c.dist],z=zones(c),pc=i=>tm(z[i][1])+' a '+tm(z[i][2])+'/km',rp=tm(predict(c)/c.dist)+'/km',out=[]
  const bE=Math.max(1,Math.round((W-taper)*.4)),cE=Math.max(bE+1,Math.round((W-taper)*.78));let peak=0
  for(let w=0;w<W;w++){
    const left=W-1-w,ph=left<taper?'Polimento':w<bE?'Base':w<cE?'Construção':'Específico'
    let km=Math.min(cap,c.km*Math.pow(1.07,w));if(ph!=='Polimento'){if(w%4===3)km*=.78;peak=Math.max(peak,km)}else km=peak*(left?.65:.4)
    const r=RUN[c.days],n=r.length,lk=Math.min(pl,Math.max(4,km*(n===3?.45:.38))),qk=Math.max(4,Math.min(12,km*.26)),ek=Math.max(3,(km-lk-qk)/(n-2)),mon=add(st,w*7),days=[]
    for(let i=0;i<7;i++){const d=add(mon,i),x={d:iso(d),i,run:null};if(iso(d)===c.date)x.run={t:'Prova',km:c.dist,b:[['Aquecimento','10 min leve e os exercícios de pré-corrida'],['Ritmo',rp],['Tempo previsto',tm(predict(c))]]}
      else if(d<race&&r.includes(i)){const j=r.indexOf(i)
        if(j===n-1&&left)x.run={t:'Longo',km:Math.round(lk),b:[['Ritmo',pc(1)],['Como fazer',ph==='Específico'?'Os 2 últimos km no ritmo da prova, '+rp:'Constante do começo ao fim']]}
        else if(j===0){if(ph==='Base')x.run={t:'Leve com retas',km:Math.round(qk),b:[['Ritmo',pc(0)],['No fim','6 retas de 80 m soltando a passada']]}
          else if(ph==='Polimento')x.run={t:'Tiros curtos',km:Math.round(Math.max(4,qk*.8)),b:[['Aquecimento','2 km leve'],['Tiros',`5 x 400 m a ${pc(3)}, pausa de 90 s`],['Volta à calma','1 km leve']]}
          else if(w%2){const q=Math.max(4,Math.round((qk-3)/.55));x.run={t:'Tiros',km:Math.round(3+q*.55),b:[['Aquecimento','2 km leve'],['Tiros',`${q} x 400 m a ${pc(3)}, pausa de 90 s`],['Volta à calma','1 km leve']]}}
          else{const q=Math.max(2,Math.round(qk-3));x.run={t:ph==='Específico'?'Ritmo de prova':'Ritmo',km:q+3,b:[['Aquecimento','2 km leve'],['Forte',`${q} km a ${ph==='Específico'?rp:pc(2)}`],['Volta à calma','1 km leve']]}}}
        else x.run={t:'Leve',km:Math.round(ek),b:[['Ritmo',pc(0)],['Como fazer','Se der pra conversar, está certo']]}}
      days.push(x)}
    out.push({w,ph,days,km:days.reduce((a,x)=>a+(x.run?.km||0),0)})}
  return out}
export const fases=P=>{const f=[];P.forEach(w=>{const l=f[f.length-1];l&&l.n===w.ph?l.c++:f.push({n:w.ph,c:1,s:w.w})});return f}

/* arquivo do relógio */
export function readTrack(txt){const x=new DOMParser().parseFromString(txt,'text/xml'),g=n=>[...x.getElementsByTagNameNS('*',n)];if(x.querySelector('parsererror'))throw Error('formato')
  const trk=g('trkpt');let km=0,sec=0,day='',pts=[],hr=[]
  if(trk.length){let p=null;for(const e of trk){const a=+e.getAttribute('lat'),b=+e.getAttribute('lon');if(p){const r=Math.PI/180,h=Math.sin((a-p[0])*r/2)**2+Math.cos(a*r)*Math.cos(p[0]*r)*Math.sin((b-p[1])*r/2)**2;km+=12742*Math.asin(Math.sqrt(h))}p=[a,b];pts.push(p)}
    const t=trk.map(e=>e.getElementsByTagNameNS('*','time')[0]?.textContent).filter(Boolean);if(t.length>1){sec=(new Date(t[t.length-1])-new Date(t[0]))/1000;day=iso(new Date(t[0]))}hr=g('hr').map(e=>+e.textContent)}
  else{g('Lap').forEach(l=>{km+=(+([...l.children].find(c=>c.localName==='DistanceMeters')?.textContent||0))/1000;sec+=+([...l.children].find(c=>c.localName==='TotalTimeSeconds')?.textContent||0)})
    const t=g('Time')[0]?.textContent;if(t)day=iso(new Date(t));hr=g('Trackpoint').map(e=>+(e.getElementsByTagNameNS('*','HeartRateBpm')[0]?.textContent||0)).filter(Boolean)
    pts=g('Position').map(e=>[+e.getElementsByTagNameNS('*','LatitudeDegrees')[0]?.textContent,+e.getElementsByTagNameNS('*','LongitudeDegrees')[0]?.textContent])}
  if(!(km>.05))throw Error('vazio');const k=Math.max(1,Math.floor(pts.length/70));return{km:Math.round(km*100)/100,sec:Math.round(sec),d:day||iso(new Date()),hr:hr.length?Math.round(hr.reduce((a,b)=>a+b,0)/hr.length):0,pts:pts.filter((_,i)=>i%k===0).map(p=>p.map(n=>+n.toFixed(5)))}}

/* exemplo, para mostrar os gráficos cheios */
export function sample(P,today,items){const L=[],T=iso(today);let i=0;for(const w of P)for(const x of w.days){if(x.d>=T)continue;for(const[k,,,,id]of items(x)){i++;if(i%7===3)continue
  if(k==='corrida')L.push({ex:1,d:x.d,k,n:x.run.t,km:Math.round(x.run.km*(.96+(i%5)*.02)*10)/10,sec:Math.round(x.run.km*(345+(i%4)*9)),hot:runLoad(x.run.km)})
  else{const S=sessions.find(s=>s.id===id);if(S)L.push({ex:1,d:x.d,k,sid:id,n:S.n,min:sMin(S),vol:k==='academia'?4300+i*9:undefined,hot:k==='along'?{}:loadOf(S)})}}}return L}

/* corrida vale mais que o resto: força, core e canela de corredor são corrida, mesmo feitos na academia */
export const tipo=S=>S.cr||S.k==='corrida'?'corrida':S.k==='academia'?'musc':S.k==='abs'?'abs':'along'
export const TP={
 corrida:{n:'Corrida',d:'Antes, na hora, depois e a força de corredor',img:'corrida',sub:[
  ['casa','Antes','Antes de sair de casa','Ainda em casa, de manhã. Solta tornozelo, quadril e panturrilha em movimento.'],
  ['hora','Na hora','Na hora de correr','Os educativos: você já está no lugar e vai começar em seguida.'],
  ['pos','Depois','Depois de correr','Pra baixar o ritmo e alongar com calma.'],
  ['forca','Força','Força na academia','Musculação pensada pra corrida, com uma perna de cada vez. O foco não é ficar grande.'],
  ['base','Core','Canela, pé e core','Em casa, nos dias em que você não corre.']]},
 musc:{n:'Academia',d:'Musculação: pernas, braços, tronco e corpo todo',img:'ginasio',sub:[
  ['perna','Pernas','Pernas','Coxa, posterior, glúteo e panturrilha.'],
  ['tronco','Braços','Braços e tronco','Peito, costas, ombros, bíceps e tríceps.'],
  ['todo','Corpo todo','Corpo todo','Um pouco de tudo no mesmo dia.'],
  ['x','Corredor','Pra quem corre','Também é na academia, mas pensado pra correr melhor, não pra ganhar tamanho.','forca']]},
 abs:{n:'ABS',d:'Em casa, na academia ou por parte do abdômen',img:'abs',sub:[
  ['casa','Em casa','Em casa','Só o chão e um colchonete.'],
  ['apar','Academia','Na academia','Com polia e carga.'],
  ['parte','Partes','Por parte do abdômen','Escolha onde quer sentir mais.'],
  ['x','Corredor','Pra quem corre','Core pra manter o tronco firme no fim da corrida.','base']]},
 along:{n:'Alongamento',d:'Corpo todo, por parte ou num momento do dia',img:'acordar',sub:[
  ['corpo','Corpo','Corpo todo','Da cabeça ao pé, numa sequência só.'],
  ['dia','Dia','No seu dia','Ao acordar, na pausa do trabalho ou antes de dormir.'],
  ['foco','Região','Uma região com calma','Mais tempo no mesmo lugar.'],
  ['parte','Partes','Por parte do corpo','Escolha onde está travado. Dá pra soltar e fortalecer.'],
  ['x','Corredor','Pra quem corre','Antes de sair e depois de correr.','casa,pos']]}}
const DIA2=['acordar','diario','n-mesa','n-noite'],FOCO=['n-coluna','n-quadril','n-pernas','n-ombro']
export const subDe=S=>{const t=tipo(S);return t==='corrida'?S.mo:t==='musc'?grupo(S):t==='abs'?(S.zone?'parte':S.x.some(x=>by(xid(x)).props.includes('cable'))?'apar':'casa'):S.area?'parte':DIA2.includes(S.id)?'dia':FOCO.includes(S.id)?'foco':'corpo'}
export const rotulo=S=>{const t=tipo(S),q=t==='corrida'&&TP.corrida.sub.find(a=>a[0]===S.mo);return S.area?'Por parte do corpo':q?'Corrida: '+q[2].toLowerCase():TP[t].n}
