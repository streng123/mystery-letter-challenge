'use strict';
const N=15;
const colors={R:['Berry','#d74c50'],O:['Tangerine','#ec853c'],Y:['Honey','#e5b947'],G:['Lime','#69a94d'],D:['Forest','#38734f'],B:['Blue','#4a88bd'],P:['Plum','#9568b1'],V:['Pink','#e982a2'],C:['Cream','#f6e6b3'],T:['Toast','#ad714b'],K:['Cocoa','#704637']};
const art=[
['Strawberry', ['.....DDD.......','....DGDDD......','...DDGGDDDD....','..RRRRRRRRRR...','.RRRYRRRRYRRR..','.RRRRRRRRRRRR..','.RYRRRYRRRRRR..','..RRRRRRRYRR...','..RRRYRRRRR....','...RRRRRRR.....','....RYRRR......','.....RRR.......','......R........']],
['Sunny egg',['...............','....CCCCCC.....','..CCCCCCCCCC...','.CCCCCCCCCCCC..','.CCCCYYYYCCCC..','CCCCYYYYYYCCCC.','CCCCYYOOYYCCCC.','CCCCYYYYYYCCCC.','.CCCCYYYYCCCC..','.CCCCCCCCCCCC..','..CCCCCCCCCC...','....CCCCCC.....']],
['Berry cupcake',['.....VVVV......','...VVVVVVVV....','..VVRVVVVRVV...','.VVVVVVVVVVVV..','.VVVRVVVVVRVV..','.VVVVVVVVVVVV..','..CCCCCCCCCC...','..TTTCTTCTTT...','...TTCTTCTT....','...TTCTTCTT....','...TTCTTCTT....','....TTTTTT.....']],
['Avocado',['......DD.......','.....DGGD......','....DGGGGD.....','....DGGGGD.....','...DGGGGGGD....','..DGGCCGGGGD...','..DGCTTCGGGD...','.DGGCTKKCGGGD..','.DGGCTKKCGGGD..','.DGGGCTCGGGGD..','..DGGGGGGGGD...','...DDGGGGDD....','.....DDDD......']],
['Donut',['.....TTTTT.....','...TTVVVVVTT...','..TVVVYVVVVVT..','.TVYVVVVVVYVVT.','.TVVVVTTTVVVVT.','TVVVVT...TVVVVT','TVYVT.....TVYVT','TVVVVT...TVVVVT','.TVVVVTTTVVVVT.','.TVYVVVVVVYVVT.','..TVVVYVVVVVT..','...TTVVVVVTT...','.....TTTTT.....']],
['Pepper pizza',['..TTTTTTTTTTT..','..YYYYYYYYYYY..','...YRYGYYRYY...','...YYYYYYYYY...','....YYRYYYR....','....YGYRYYY....','.....YYYYY.....','.....YRYYY.....','......YGY......','......YYY......','.......Y.......']],
['Watermelon',['.DDDDDDDDDDDDD.','.GGGGGGGGGGGGG.','..CRRRRRRRRRC..','..CRKRRRKRRRC..','...CRRRRRRRC...','...CRRKRRKRC...','....CRRRRRC....','....CRKRRRC....','.....CRRRC.....','......CRC......','.......C.......']],
['Peach',['........DG.....','.......DDG.....','...OOODGDOOO...','..OOOOOOOOOOO..','.OOVVOOOOOOOOO.','.OVVVVOOOOOOOO.','.OVVVOOOOOOOOO.','.OVVOOOOOOOOOO.','..OVOOOOOOOOO..','...OOOOOOOOO...','....OOOOOOO....','.....OOOOO.....']],
['Burger',['....TTTTTTT....','..TTTCTCTCTTT..','.TCTTTTTTTCTTT.','TTTTTTTTTTTTTTT','.GGDGGDGGDGGG..','.RRRRRRRRRRRRR.','..YYYYYYYYYYY..','KKKKKKKKKKKKKKK','.GGDGGDGGDGGG..','.TTTTTTTTTTTTT.','..TTTTTTTTTTT..']],
['Sushi roll',['....DDDDDDD....','..DDCCCCCCCDD..','.DCCCCCCCCCCCD.','.DCCCOOOOCCCCD.','DCCOORRROOCCCCD','DCCORRRRROCCCCD','DCCORRRRROCCCCD','DCCOORRROOCCCCD','DCCCCOOOOCCCCCD','.DCCCCCCCCCCCD.','.DCCCCCCCCCCCD.','..DDCCCCCCCDD..','....DDDDDDD....']],
['Pancakes',['....TTTTTTT....','..TTTOOOOOTTT..','.TTOOOYYYOOOTT.','TTTOOYYYYYOOTTT','.TTTOOOOOOOTTT.','..TTTTTTTTTTT..','.CCCCCCCCCCCCC.','TTTTTTTTTTTTTTT','.TTTTTTTTTTTTT.','..TTTTTTTTTTT..']],
['Blueberry pie',['....TTTTTTT....','..TTBBBBBBBTT..','.TBBTBBTBBTBBT.','TBBTBBTBBTBBTBT','TBTBBTBBTBBTBBT','TTBBTBBTBBTBBTT','TBBTBBTBBTBBTBT','TBTBBTBBTBBTBBT','TTBBTBBTBBTBBTT','.TBTBBTBBTBBTT.','..TTBBBBBBBTT..','....TTTTTTT....']]
];
const extraArt=[["Ice cream sundae",["......R......",".....RRR.....","...VVVCVVV...","..VVVCVVVVC..",".VVVVVVVVVVV.","..VVVCRVVVC..","...CCCCCCC...","..BOBOBOBOB..","...BBBBBBB...","...BCBCBCB...","....BBBBB....",".....BBB.....","....BBBBB...."]],["Bento lunch",["KKKKKKKKKKKKKKK","KCCCCCCKOOOOOOK","KCCCRCCKORROOOK","KCCRRCCKOOROOOK","KCCCCCCKOOOOOOK","KCCGCCCKOOOOOOK","KKKKKKKKKKKKKKK","KGGDDGGKCCCCCCK","KGDDDGGKCBBBCCK","KGGDGGGKCBPPBCK","KDDGGGGKCBBBBCK","KGGGGGGKCCCCCCK","KKKKKKKKKKKKKKK"]],["Fruit tart",["....TTTTTTT....","..TTCCCCCCCTT..",".TCCVVVCCBBCCT.","TCCVRRVCCBPBCCT","TCCVVVCCBBBCCCT","TCGCCCCYYCCCRCT","TCGDGCYYYYCRRCT","TCCGGCYYYYCRRCT","TCCCCCYYCCCRRCT","TCCOOOCCCCCCCCT",".TCOYOCCBBBCCT.","..TTOOOCBCCTT..","....TTTTTTT...."]],["Taco",["....TTTTTTT....","..TTYYYYYYYTT..",".TYYYYYYYYYYYT.","TYYYYYYOYYYYYYT","TYYGGGYYYGGGYYT","TYGDRGGDGRGDGYT","TYGGRRGGGGRRGYT","TYYYYTTTYYYYYYT",".TYYYYYYYOYYYT.","..TTYYYYYYYTT..","....TTTTTTT...."]],["Macarons",["..VVVVV........",".VVRVVVV.......","VVVVVVVVV......",".CCCCCCC.......",".VVVVVVV.......","..VVVVV..GGGG..",".......GGGGGGG.","......GGGDGGGGG","......CCCCCCCCC","......GGGGGGGGG",".......GGGGGGG.","..PPPPP..GGGG..",".PPBPPPP.......","PPPPPPPPP......",".CCCCCCC......."]],["Cherry cake",["......DD.......",".....DRRD......","....RRRRRR.....","...CCCCCCCCC...","..CCCCCCCCCCC..",".CCVVVCCVVVCCC.",".CVVVVVVVVVVCC.",".TTTTTTTTTTTTT.",".CCCCCCCCCCCCC.",".VVVVVVVVVVVVV.",".CCCCCCCCCCCCC.",".TTTTTTTTTTTTT.",".TTTTTTTTTTTTT.","..TTTTTTTTTTT.."]],["Breakfast toast",["...TTTTTTTTT...","..TTTTTTTTTTT..",".TTCCCCCCCCCTT.",".TCCCCCCCCCCCT.",".TCCGGGGGCCCCT.",".TCDGGGGGDCCCT.",".TCDGYYYYGDCCT.",".TCGYYYYYGGCCT.",".TCDGYYYYGDCCT.",".TCDGGGGGDCCCT.",".TCCCCCCCCCCCT.",".TTCCCCCCCCCTT.","..TTTTTTTTTTT.."]],["Rainbow popsicle",[".....VVVVV.....","....VVVRVVV....","...VVVRRVVVV...","...RRRRRRRRR...","...RORRRRORR...","...OOOOOOOOO...","...OOYOOOYOO...","...YYYYYYYYY...","...YYGYYYGYY...","...GGGGGGGGG...","...GGBGGGBGG...","...BBBBBBBBB...","....PPPPPPP....","......TTT......","......TTT......"]],["Kiwi slice",["....TTTTTTT....","..TTGGGGGGGTT..",".TGGDGKGKDGGGT.","TGGKGGGGGKGGGGT","TGDGGCCCGGGDGGT","TGGKCCYCCKGGGGT","TGDGCCYCCGDGGGT","TGGKCCYCCKGGGGT","TGGGGCCCGGGDGGT","TGKGGGGGGGKGGGT",".TGGDGKGKDGGGT.","..TTGGGGGGGTT..","....TTTTTTT...."]],["Garden salad",[".GGDGGDGGDGGGG.","GGGDDGGGDGGGDGG","GDRRGGYYGGGOGDG","GDRRGGYYGGOOGGG","GGGDDGDGGDDGGGG","GGOOGGDRRGGCGGG","GGGOGGDRRGGCCGG","GGDGGGGGDDGGDGG",".CCCCCCCCCCCCC.","..BBBBBBBBBBB..","...BCBCBCBCB...","....BBBBBBB....",".....BBBBB....."]],["Chocolate truffle",["....KKKKKKK....","..KKTTTTTTTKK..",".KTKTTCTTKTTTK.","KTKTTCTTTKTTTTK","KTKTTTTTTKTTTTK","KTTKTTTTTKTTTTK","KTTTTKKKKTTTTTK","KTTTKTTTKTTTTTK","KTTKTTCTTTKTTTK","KTTKTTTTTTKTTTK",".KTTKTTTTKTTTK.","..KKTTTTTTTKK..","....KKKKKKK...."]],["Picnic basket",[".....TTTTT.....","....TT...TT....","...TT.....TT...","...T.......T...","..TGGGDRRRRTT..",".TGGGGDRRYRRTT.","TTTTTTTTTTTTTTT","TKTKTKTKTKTKTKT",".TKTKTKTKTKTKT.",".KTKTKTKTKTKTK.",".TKTKTKTKTKTKT.",".KTKTKTKTKTKTK.","..TTTTTTTTTTT.."]]];
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function outside(board){const N=Math.sqrt(board.length);let seen=new Set(),q=[];function add(x,y){if(x<0||y<0||x>=N||y>=N)return;let i=y*N+x;if(!board[i]&&!seen.has(i)){seen.add(i);q.push(i)}}for(let i=0;i<N;i++){add(i,0);add(i,N-1);add(0,i);add(N-1,i)}for(let k=0;k<q.length;k++){let i=q[k],x=i%N,y=Math.floor(i/N);add(x+1,y);add(x-1,y);add(x,y+1);add(x,y-1)}return seen}
function accessible(board,locks={}){const N=Math.sqrt(board.length);const seen=outside(board),out=[];board.forEach((c,i)=>{if(!c||board[locks[i]])return;const x=i%N,y=Math.floor(i/N);if(x===0||x===N-1||y===0||y===N-1||seen.has(i-N)||seen.has(i+N)||(x>0&&seen.has(i-1))||(x<N-1&&seen.has(i+1)))out.push(i)});return out}
function classicArt(level){let variant=level<36?Math.floor(level/art.length):3,a=level<36?art[level%art.length]:extraArt[level-36],board=Array(N*N).fill(null);a[1].forEach((row,y)=>{[...row].forEach((c,x)=>{if(c==='.')return;let yy=y+Math.floor((N-a[1].length)/2),xx=x;if(variant===1)xx=N-1-x;if(variant===2){xx=N-1-x;yy=N-1-yy}if(variant===1&&c==='R')c='V';if(variant===2&&c==='Y')c='O';board[yy*N+xx]=c})});return {board,name:a[0]+(variant===1?' · twist':variant===2?' · remix':'')}}
function build(level,legacy=false,original=false){if(!original&&specialArt(level))return challenge(level,0,banquet(level));if(level>=152)return challenge(level);if(level>=68)return makeRecipe(Math.floor((level-68)/12),(level-68)%12,0,0,legacy);if(level>=48)return buildBig(level);const variant=level<36?Math.floor(level/art.length):3,{board,name}=classicArt(level),random=rng(level*871+941);let temp=board.slice(),solution=[];while(temp.some(Boolean)){let choices=accessible(temp),cs=[...new Set(choices.map(i=>temp[i]))];let color=cs[Math.floor(random()*cs.length)];let target=Math.min(variant===0?18:variant===1?12:variant===2?9:8,3+Math.floor(random()*12));let n=0;while(n<target){let i=accessible(temp).find(i=>temp[i]===color);if(i===undefined)break;temp[i]=null;n++}solution.push({color,n})}
let laneCount=level<3?3:4,lanes=Array.from({length:laneCount},()=>[]);solution.forEach((t,i)=>{let l=Math.floor(random()*laneCount);if(i===0)l=0;lanes[l].push({...t,id:i})});return {board,lanes,solution,name,slots:level<12?4:level<36?3:2,total:board.filter(Boolean).length}}

const BIG_NAMES=['Lemon tea','Cherry sundae','Rainbow roll','Hot cocoa','Strawberry shortcake','Stack of waffles','Berry smoothie','Corn on the cob','Picnic sandwich','Fruit bowl','Chocolate cake','Garden feast','Lemon meringue','Blueberry pancakes','Dumpling basket','Spaghetti dinner','Chocolate sundae','Tropical fruit plate','Birthday cake','Picnic banquet'];
function bigArt(k){
 const size=k<6?23:k<12?27:31,b=Array(size*size).fill(null),scale=size/25;
 // A shared 25-unit design space, sampled at pixel centers.
 function draw(c,fn){for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(fn((x+.5)/scale,(y+.5)/scale))b[y*size+x]=c}
 function rect(c,x,y,w,h){draw(c,(a,d)=>a>=x&&a<x+w&&d>=y&&d<y+h)}
 function ellipse(c,x,y,rx,ry){draw(c,(a,d)=>((a-x)/rx)**2+((d-y)/ry)**2<=1)}
 function poly(c,points){draw(c,(x,y)=>{let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,d]=points[i],[e,f]=points[j];if((d>y)!=(f>y)&&x<(e-a)*(y-d)/(f-d)+a)inside=!inside}return inside})}
 function line(c,x,y,X,Y,w=1){draw(c,(a,d)=>{let t=Math.max(0,Math.min(1,((a-x)*(X-x)+(d-y)*(Y-y))/((X-x)**2+(Y-y)**2||1)));return (a-x-t*(X-x))**2+(d-y-t*(Y-y))**2<(w/2)**2})}
 function berry(x,y,r=2){ellipse('R',x,y,r,r);ellipse('V',x-r*.3,y-r*.3,r*.32,r*.32);poly('D',[[x-r*.65,y-r*.6],[x,y-r*1.25],[x+r*.65,y-r*.6],[x,y-r*.3]])}
 function blueberry(x,y,r=1.7){ellipse('B',x,y,r,r);ellipse('P',x+.3,y+.3,r*.45,r*.45);rect('C',x-.65,y-.9,.7,.7)}
 function leaf(x,y,angle=0){poly('D',[[x-3,y],[x,y-2],[x+3,y],[x,y+2]]);line('G',x-2,y,x+2,y,.8)}
 switch(k){
 case 0: // cup with handle, tea and lemon
 ellipse('T',12,21,10,2);ellipse('C',12,20.5,9.5,1.7);ellipse('B',19,13,5,4.5);ellipse(null,19,13,2.7,2.5);
 poly('B',[[3,9],[19,9],[18,18],[15,20],[7,20],[4,17]]);poly('C',[[4,10],[7,10],[7,17],[9,19],[6,18],[5,16]]);
 ellipse('T',11,9,8,3);ellipse('O',11,9,6.8,1.8);ellipse('Y',15.5,8,4,4);ellipse('C',15.5,8,3.2,3.2);ellipse('Y',15.5,8,2.7,2.7);line('C',15.5,5,15.5,11);line('C',12.6,8,18.4,8);line('C',13.5,6,17.5,10);line('C',13.5,10,17.5,6);line('D',8,4,7,7,.8);break;
 case 1: // sundae glass
 ellipse('B',12.5,22,6,1.4);rect('B',11.5,18,2,4);poly('B',[[4,12],[21,12],[18,18],[15,20],[10,20],[7,18]]);
 poly('C',[[6,13],[9,13],[10,18],[8,17]]);ellipse('V',8,9.5,5,5);ellipse('C',16,9.4,5,5);ellipse('P',12,6,5,4.2);ellipse('V',12,5,4,2);berry(12.5,2.8,1.8);line('D',13,1.6,15,1,.8);for(let i=0;i<5;i++){ellipse('O',6+i*2.8,10+(i%2),.6,.65)}break;
 case 2: // sushi platter
 ellipse('B',12.5,12.5,11.8,10);ellipse('C',12.5,12.5,10.4,8.7);
 for(let i=0;i<4;i++){let x=7+(i%2)*10,y=8+Math.floor(i/2)*9;ellipse('D',x,y,4.4,4.4);ellipse('K',x,y,3.9,3.9);ellipse('C',x,y,3.2,3.2);ellipse('O',x,y,2,2);rect(i%2?'G':'R',x-1,y-1,2,2);rect('Y',x-.7,y-.7,.8,.8)}break;
 case 3: // cocoa mug
 ellipse('R',19,12,5,5);ellipse(null,19,12,2.7,2.7);poly('R',[[3,7],[19,7],[18,19],[16,21],[6,21],[4,19]]);poly('V',[[4,9],[7,9],[7,18],[5,18]]);ellipse('K',11,7,8,3);ellipse('T',11,7,6.8,1.9);rect('C',6,5,4,3);rect('C',11,6,5,3);rect('V',12,8,4,1);poly('C',[[11,12],[13,11],[15,12],[15,14],[11,17],[7,14],[7,12],[9,11]]);break;
 case 4: // layer slice
 poly('T',[[3,10],[16,2],[22,8],[22,21],[3,21]]);poly('C',[[3,10],[16,2],[22,8],[6,13]]);poly('V',[[3,14],[22,11],[22,14],[3,17]]);poly('Y',[[3,17],[22,14],[22,17],[3,20]]);poly('C',[[3,10],[6,13],[22,8],[22,10],[6,15],[3,13]]);poly('R',[[3,19],[22,16],[22,18],[3,21]]);berry(12,5,2.5);berry(17.5,5,2.1);break;
 case 5: // waffles with syrup, butter and berries
 ellipse('C',12.5,21,11,2.1);
 for(let dy of [5,2,0]){poly('T',[[3,9+dy],[15,5+dy],[22,11+dy],[10,16+dy],[3,14+dy]]);poly('Y',[[3,9+dy],[15,5+dy],[22,11+dy],[10,16+dy]])}
 for(let i=0;i<4;i++){line('O',5+i*3,9-i,12+i*3,14-i,1.2);line('O',5+i*1.5,10+i,16+i*1.5,6+i,1.2)}
 poly('T',[[9,9],[13,7],[17,8],[18,11],[15,13],[11,12],[8,10]]);rect('C',11,8,4,3);berry(7,16,2.3);blueberry(18,15,1.6);blueberry(20,17,1.6);break;
 case 6: // smoothie
 poly('V',[[6,7],[19,7],[17,22],[8,22]]);poly('P',[[15,8],[19,8],[17,22],[14,22]]);poly('C',[[7,9],[9,9],[10,20],[8,20]]);ellipse('P',12.5,7,6.5,2.3);ellipse('V',12.5,7,5.1,1.4);line('R',15,7,19,1.8,1.3);line('C',17,4,18,3,.8);berry(7,5,2.8);blueberry(17,8,1.8);blueberry(11,10,1.1);ellipse('C',12,15,2.1,2.1);ellipse('V',12,15,1.2,1.2);break;
 case 7: // corn
 ellipse('D',12,12,7.5,10.5);ellipse('Y',12,11,6,10);for(let y=3;y<=19;y+=2.2)for(let x=7.5;x<17;x+=2.3){if(((x-12)/5.6)**2+((y-11)/9.6)**2<.98){ellipse('O',x,y,1.1,.95);ellipse('Y',x-.18,y-.25,.74,.6);rect('C',x-.5,y-.55,.55,.45)}}
 poly('G',[[4,12],[10,16],[12,23],[7,20],[4,16]]);poly('D',[[20,10],[16,17],[12,23],[19,20],[22,14]]);line('G',20,13,14,21,1);break;
 case 8: // sandwich
 poly('K',[[1,15],[11,5],[24,12],[22,21],[7,23]]);poly('T',[[1,14],[11,4],[24,11],[22,16],[7,19]]);poly('C',[[3,13],[11,6],[22,11],[20,15],[7,17]]);
 poly('G',[[1,16],[4,15],[7,18],[10,16],[14,18],[18,16],[23,15],[22,19],[7,21]]);poly('R',[[2,17],[7,20],[22,17],[22,19],[7,22],[2,19]]);poly('Y',[[4,20],[8,23],[14,22],[13,20],[21,20],[23,18],[15,19]]);for(let i=0;i<7;i++){rect('T',7+i*1.8,12+(i%2)*1.4,.7,.7)}break;
 case 9: // fruit bowl
 ellipse('B',12.5,19.5,10,3);poly('B',[[1,12],[24,12],[22,19],[18,22],[7,22],[3,19]]);ellipse('C',12.5,12,11.5,3.4);ellipse('T',12.5,12,10.5,2.7);ellipse('O',6.5,8.5,4,4);ellipse('Y',6,7,2.2,1.7);berry(15,8,4);ellipse('G',19.5,9,3.8,3.6);leaf(19,6);blueberry(8,12,2);blueberry(11,11,2);blueberry(14,12,2);poly('C',[[4,15],[6,16],[8,20],[6,19]]);line('C',9,20,20,18,1);break;
 case 10: // tall chocolate cake
 ellipse('C',12.5,23,11,1.2);rect('K',4,7,17,15);ellipse('K',12.5,7.5,8.5,3);ellipse('T',12.5,7,8,2.4);rect('T',4,11,17,2);rect('C',4,13,17,1.5);rect('T',4,17,17,2);rect('V',4,19,17,1);for(let i=0;i<6;i++){ellipse('K',5.5+i*2.8,9,1.3,2.1)}berry(7,6,2.1);berry(12,5,2.4);berry(18,6,2.1);for(let i=0;i<5;i++){ellipse('Y',6+i*3,15.5,.65,.65)}break;
 case 11: // colorful meal platter
 ellipse('B',12.5,12.5,12,11);ellipse('C',12.5,12.5,10.7,9.7);
 for(let i=0;i<7;i++){let x=5+(i%3)*2.5,y=6+Math.floor(i/3)*2.8;ellipse(i%2?'G':'D',x,y,2.5,2.2)}
 berry(7,7,2);ellipse('O',15.5,7,5,4.2);ellipse('Y',15.5,7,4,3.2);line('C',13,5,18,9,1);line('C',13,9,18,5,1);
 poly('T',[[3,16],[11,12],[15,20],[7,22]]);poly('Y',[[4,16],[11,13],[14,19],[7,21]]);line('R',7,17,11,16,1.5);line('G',7,19,12,18,1.5);
 ellipse('V',18.5,16.5,4,4);ellipse('K',18.5,16.5,2.4,2.4);ellipse('C',18.5,16.5,1.3,1.3);blueberry(17,20,1.4);break;

 case 12: // lemon meringue slice
 ellipse('B',12.5,22,11.5,2);ellipse('C',12.5,21.6,10.3,1.5);
 poly('T',[[2,12],[16,5],[23,11],[23,20],[3,21]]);poly('Y',[[3,14],[23,12],[23,18],[3,19]]);poly('O',[[3,17],[23,16],[23,18],[3,19]]);
 poly('C',[[2,12],[16,5],[23,11],[21,13],[3,15]]);for(let i=0;i<5;i++){ellipse('C',5+i*3.8,11-i*.45,2.2,2.3);ellipse('T',5+i*3.8,9.4-i*.45,.8,.65)}
 ellipse('Y',17,5.3,3.2,3.2);ellipse('C',17,5.3,2.7,2.7);ellipse('Y',17,5.3,2.35,2.35);line('C',14.7,5.3,19.3,5.3,.6);line('C',17,3,17,7.6,.6);leaf(11,5);break;
 case 13: // blueberry pancakes
 ellipse('B',12.5,22.5,11.5,1.8);ellipse('C',12.5,22,10,1.2);
 for(let y of [19,16.5,14,11.5]){ellipse('T',12.5,y,10,3.3);ellipse('Y',12.5,y-.8,9.8,2.5);ellipse('O',12.5,y-.9,8.2,1.9)}
 ellipse('T',11,11,6.5,1.9);poly('T',[[5,11],[7,11],[8,18],[6,17]]);poly('T',[[14,11],[16,11],[17,19],[15,20]]);
 rect('C',10,9,4,2.5);for(const [x,y,r] of [[5,10,1.6],[8,8,1.7],[17,10,1.7],[20,12,1.5],[7,21,1.5],[19,21,1.6]])blueberry(x,y,r);break;
 case 14: // bamboo steamer with dumplings
 ellipse('K',12.5,22,11.5,1.5);poly('T',[[2,11],[23,11],[22,20],[18,22],[7,22],[3,20]]);ellipse('O',12.5,12,10.5,5.8);ellipse('T',12.5,12,9,4.8);
 for(const [x,y] of [[7,10],[15,8],[18,14],[10,15]]){ellipse('C',x,y,4.3,3.2);poly('C',[[x-3.5,y],[x,y-4.5],[x+3.5,y]]);line('Y',x,y-3.6,x-2.2,y+1,.65);line('Y',x,y-3.6,x+2.2,y+1,.65);line('T',x-2.7,y+1.5,x+2.6,y+1.5,.6)}
 line('Y',4,19,21,19,.8);line('Y',5,21,20,21,.6);leaf(10,5);break;
 case 15: // spaghetti and fork
 ellipse('B',12.5,12.5,11.8,10.8);ellipse('C',12.5,12.5,10.3,9.3);ellipse('O',11.6,13,8.5,7.2);
 for(let i=0;i<7;i++){let y=7+i*1.8;line('Y',5,y,8,y-1,1);line('Y',8,y-1,14,y+1,1);line('Y',14,y+1,18,y,1)}
 for(const [x,y] of [[8,10],[14,8],[16,15],[10,17]]){ellipse('R',x,y,2.1,1.9);ellipse('T',x+.3,y+.4,1,.85)}
 leaf(12,11);line('K',22,3,20,16,1.2);for(let i=0;i<3;i++)line('K',19+i*1.1,3,18.6+i*1.1,6, .6);break;
 case 16: // sundae with chocolate drizzle
 ellipse('B',12.5,23,7,1.3);rect('B',11.5,18,2,4.5);poly('B',[[3,11],[22,11],[18,18],[14,20],[10,20],[6,18]]);
 poly('C',[[5,12],[7,12],[10,19],[7,17]]);ellipse('C',7.3,9.5,4.5,4.3);ellipse('V',17.5,9.5,4.7,4.3);ellipse('T',12,6,5.2,4.5);ellipse('K',12,5.5,5.1,2.8);
 for(let i=0;i<4;i++)rect('K',8+i*2.4,6.1,1.2,2+i%2);berry(12,2.8,1.9);rect('Y',19.1,4,2,7.5);for(let i=0;i<4;i++)line('T',19,5+i*1.5,21,5.5+i*1.5,.7);break;
 case 17: // fruit plate with pineapple and citrus
 ellipse('B',12.5,12.5,12,10.8);ellipse('C',12.5,12.5,10.5,9.3);
 ellipse('Y',8,12,4.7,6);for(let i=0;i<5;i++){line('O',4.4,9+i*1.8,11.5,12+i*1.4,.8);line('O',11.5,8+i*1.8,4.5,11+i*1.4,.8)}
 poly('D',[[5,7],[5,2],[8,5],[9,1],[10,5],[13,2],[12,7]]);ellipse('O',18,8,4.5,4.1);ellipse('C',18,8,3.8,3.5);ellipse('O',18,8,3.3,3);line('C',14.7,8,21.3,8,.65);line('C',18,5,18,11,.65);
 berry(16.5,16,2.8);berry(20,17.5,2.4);blueberry(10,19,1.9);blueberry(14,20,1.7);break;
 case 18: // party cake with candles
 ellipse('B',12.5,23,11.2,1.1);rect('T',3,9,19,13);ellipse('V',12.5,9,9.5,3.4);rect('C',3,13,19,2.4);rect('V',3,18,19,2.3);rect('C',3,20,19,1.4);
 for(let i=0;i<6;i++)ellipse('V',4.6+i*3.2,11,1.5,2);for(let i=0;i<5;i++){let x=6+i*3.2;rect(i%2?'B':'R',x,3,1.2,4.5);line('C',x,4,x+1,4.8,.6);ellipse('Y',x+.6,1.9,.7,1.1)}
 for(let i=0;i<6;i++){rect(i%2?'G':'Y',5+i*2.8,16,.85,.85);rect('P',5+i*2.8,19,.65,.65)}break;
 case 19: // farmhouse picnic feast
 ellipse('G',12.5,12.5,12,11);ellipse('C',12.5,12.5,10.8,9.8);
 ellipse('T',8,8,5,4.5);ellipse('Y',8,8,4.1,3.7);for(let i=0;i<3;i++){line('O',5+i*2,6,7+i*2,10,.7)}
 poly('T',[[13,5],[19,4],[23,10],[15,13]]);poly('Y',[[14,6],[19,5],[22,10],[16,12]]);ellipse('R',18,8,1.2,1.2);ellipse('R',20,10,1,1);rect('G',15,8,1.3,1.3);
 ellipse('D',7,17,4.5,4);for(let i=0;i<5;i++)ellipse(i%2?'G':'D',5+i*1.15,16+i%2,1.4,1.4);ellipse('R',6,17,1.2,1.1);ellipse('Y',9,18,1.1,1.1);
 ellipse('P',16,17.5,4.4,4.2);ellipse('V',16,17.5,3.7,3.5);ellipse('K',16,17.5,2,1.8);blueberry(21,16,1.4);blueberry(19,21,1.4);berry(12,20,1.6);break;
 }
 return {board:b,size,name:BIG_NAMES[k]}
}
// New recipe worlds. Each world has twelve distinct food compositions.
const WORLDS=[
 ['Orchard','Fruit and garden favorites',['Apple','Pear','Orange','Cherry duo','Grape bunch','Banana','Pineapple','Lemon','Dragon fruit','Plum','Apricot','Mango'],['R','G','O','Y','P','V','D','C','T']],
 ['Bakery','Freshly baked treats',['Apple turnover','Pear pastry','Citrus tart','Cherry buns','Pull-apart rolls','Crescent roll','Pineapple cake','Oval Danish','Diamond cookie','Jam biscuit','Layer cake','Cake wedge'],['T','Y','C','K','O','R','B','V','P']],
 ['Breakfast Club','A sunny start to the day',['Baked apple','Poached pear','Orange slice','Berry bites','Breakfast berries','Banana','Pineapple','Fruit toast','Fruit pastry','Plum','Breakfast stack','French toast wedge'],['Y','T','C','O','R','B','G','K','V']],
 ['Market Kitchen','Savory snacks and lunches',['Tomato','Bell pepper','Onion cross-section','Cherry tomatoes','Olive bites','Banana pepper','Garden pineapple','Squash slice','Stuffed pastry','Eggplant','Layered vegetable bake','Savory slice'],['G','D','R','O','P','Y','C','T','K']],
 ['Sweet Shop','Candy, frostings and hidden stacks',['Apple bonbon','Pear drop','Candy wheel','Cherry gummies','Jelly beans','Banana candy','Pineapple candy','Oval lozenge','Diamond candy','Caramel chew','Layered gumdrop','Rainbow fudge'],['V','Y','R','P','B','O','G','C','K']],
 ['Tea Garden','Two-color ants and locked bites',['Apple tea cake','Pear tea cake','Lemon wheel','Cherry bites','Tea biscuits','Crescent biscuit','Pineapple cake','Oval scone','Diamond shortbread','Plum tart','Layered macaron','Ginger slice'],['G','C','Y','T','P','R','B','O','V']],
 ['Grand Banquet','Big plates and trickier locked bites',['Stuffed tomato','Stuffed pastry','Citrus centerpiece','Roasted cherry tomatoes','Party snacks','Crescent pastry','Tropical centerpiece','Oval herb bread','Diamond tart','Dinner roll','Cheese stack','Celebration cake'],['T','C','O','G','R','Y','B','P','K']]
];
function recipeArt(world,recipe,seed=0,sizeOverride=0){
 const [title,desc,names,pal]=WORLDS[world],size=sizeOverride||[17,19,21,23,25,27,29][world],b=Array(size*size).fill(null),r=rng((world+1)*73471+recipe*977+seed),off=(recipe*2+Math.floor(r()*pal.length))%pal.length;
 const a=pal[off],c=pal[(off+1)%pal.length],d=pal[(off+2)%pal.length],e=pal[(off+4)%pal.length],f=pal[(off+6)%pal.length];
 function draw(color,fn){for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(fn((x+.5)*25/size,(y+.5)*25/size))b[y*size+x]=color}
 function ell(col,x,y,rx,ry){draw(col,(u,v)=>((u-x)/rx)**2+((v-y)/ry)**2<=1)}
 function rect(col,x,y,w,h){draw(col,(u,v)=>u>=x&&u<x+w&&v>=y&&v<y+h)}
 function line(col,x,y,X,Y,w=1.2){draw(col,(u,v)=>{let t=Math.max(0,Math.min(1,((u-x)*(X-x)+(v-y)*(Y-y))/((X-x)**2+(Y-y)**2||1)));return (u-x-t*(X-x))**2+(v-y-t*(Y-y))**2<(w/2)**2})}
 function poly(col,points){draw(col,(x,y)=>{let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[c,d]=points[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside}return inside})}
 function garnish(x,y){ell(e,x,y,1.5,1.4);ell(f,x-.4,y-.4,.5,.5)}
 function leaf(x,y){poly('D',[[x-3,y],[x,y-2.6],[x+3,y-1],[x+1,y+1]]);line('G',x-2,y,x+2,y-1,.65)}
 if(world>=2&&world!==4){ell('B',12.5,13,11.8,10.8);ell('C',12.5,13,10.7,9.6)}
 switch(recipe){
 case 0:ell(c,8,12,6,8);ell(c,17,12,6,8);ell(a,12.5,15,8.6,7.4);ell(a,8,11,5.5,5);ell(a,17,11,5.5,5);ell(d,7,10,1.5,3.4);line('T',12,6,13,2,1.3);leaf(15,4);break;
 case 1:ell(c,12.5,15.8,8,6.5);ell(a,12,10,5.7,7);ell(a,12.5,16,7.3,6);ell(d,9,11,1.4,3);line('T',12,5,14,2,1.2);leaf(16,4);break;
 case 2:ell(c,12.5,12.5,10,10);ell(d,12.5,12.5,8.8,8.8);ell(a,12.5,12.5,7.8,7.8);for(let i=0;i<8;i++){let t=i*Math.PI/4;line(d,12.5,12.5,12.5+Math.cos(t)*7.4,12.5+Math.sin(t)*7.4,.85)}ell(e,12.5,12.5,1.1,1.1);break;
 case 3:ell(c,7,15.5,5.7,5.3);ell(c,18,15.5,5.7,5.3);ell(a,7,14,5,4.7);ell(a,18,14,5,4.7);ell(d,5,12,1.3,1.5);ell(d,16,12,1.3,1.5);line('D',7,10,12,3,1);line('D',18,10,12,3,1);leaf(15,4);break;
 case 4:for(let y=0;y<4;y++)for(let x=0;x<4-y;x++){let X=5.8+y*2.2+x*4.5,Y=7+y*4.2;ell(c,X,Y,3,3);ell((x+y)%3===0?d:a,X-.2,Y-.2,2.7,2.7);ell(e,X-.8,Y-.9,.75,.75)}leaf(12,3.8);break;
 case 5:poly(c,[[3,7],[6,5],[10,13],[15,16],[22,13],[23,17],[16,22],[9,20],[4,15]]);poly(a,[[4,7],[6,6],[10,12],[15,15],[22,13],[22,16],[15,19],[9,17],[6,13]]);line(d,5,8,9,15,1);line(d,9,15,15,17,1);rect(e,21,13,2,3);break;
 case 6:ell(c,12.5,14,7.5,9);ell(a,12.5,14,6.8,8);for(let i=0;i<5;i++){line(d,6,8+i*2.6,18,12+i*2.6,.9);line(d,18,8+i*2.6,6,12+i*2.6,.9)}poly('D',[[7,7],[6,2],[10,5],[12,1],[14,5],[19,2],[18,7]]);break;
 case 7:ell(c,12.5,12.5,10,6.7);ell(a,12.5,12,9.3,6.2);ell(d,12.5,12,7.7,4.9);for(let i=0;i<6;i++){let t=i*Math.PI/3;line(a,12.5,12,12.5+Math.cos(t)*7.4,12+Math.sin(t)*4.5,.85)}garnish(12.5,12);break;
 case 8:poly(c,[[4,8],[13,3],[22,8],[21,20],[12,23],[3,19]]);poly(a,[[5,8],[13,4],[21,8],[20,18],[12,21],[4,18]]);ell(d,12.5,13,6.6,6.4);for(let i=0;i<14;i++){let t=r()*Math.PI*2,rx=r()*5;ell(e,12.5+Math.cos(t)*rx,13+Math.sin(t)*rx,.48,.48)}break;
 case 9:ell(c,12.5,15,9,7);ell(a,12.5,14.5,8.5,6.6);ell(d,8,12,2,2.8);line(e,13,8,15,13,.9);line('T',12,8,13,4,1);leaf(16,5);break;
 case 10:ell(c,12.5,17,9.5,5);rect(c,4,9,17,8);ell(a,12.5,9,8.5,5);ell(d,12.5,8,6.8,3.6);rect(e,4,14,17,2);for(let i=0;i<5;i++)garnish(6+i*3.3,10+(i%2)*2);break;
 case 11:poly(c,[[3,9],[15,4],[22,9],[22,20],[7,22],[3,17]]);poly(a,[[4,9],[15,5],[21,9],[7,13]]);poly(d,[[7,13],[21,9],[21,19],[7,21]]);poly(e,[[7,16],[21,12],[21,14],[7,18]]);for(let i=0;i<4;i++)garnish(8+i*3,10-i*.6);break;
 }
 // More intricate worlds add a small distinct accompaniment.
 if(world>=3&&world!==4){garnish(5,21);garnish(20,5)}
 if(seed%2)for(let y=0;y<size;y++)for(let x=0;x<Math.floor(size/2);x++){const i=y*size+x,j=y*size+size-1-x;[b[i],b[j]]=[b[j],b[i]]}
 return {board:b,size,name:names[recipe],world:title};
}
// Recipe artwork 2.1: actual food silhouettes, ingredient-specific color schemes,
// distinct sets per world. The original 2.0 generator remains for saved puzzles.
const FRESH_RECIPES=[
 [['Red apple','apple','R'],['Green pear','pear','G'],['Orange slice','citrus','O'],['Cherries','cherries','R'],['Purple grapes','grapes','P'],['Banana','banana','Y'],['Pineapple','pineapple','Y'],['Lemon','lemon','Y'],['Dragon fruit','dragon','V'],['Plum','plum','P'],['Peach','peach','O'],['Mango','mango','O']],
 [['Blueberry muffin','cupcake','B'],['Croissant','croissant','T'],['Cinnamon roll','swirl','T'],['Cherry Danish','tart','R'],['Sesame bagel','ring','T'],['Baguette','loaf','Y'],['Chocolate cookie','cookie','K'],['Strawberry macaron','macaron','V'],['Pretzel','pretzel','T'],['Jam toast','toast','R'],['Layer cake','cake','V'],['Lemon tart','tart','Y']],
 [['Sunny eggs','egg','Y'],['Berry pancakes','pancakes','R'],['Avocado toast','toast','G'],['Waffle with syrup','waffle','T'],['Blueberry cereal','bowl','B'],['Breakfast sandwich','burger','Y'],['Fruit smoothie','drink','V'],['Strawberry yogurt','bowl','R'],['Bacon and eggs','egg','T'],['Honey toast','toast','Y'],['Breakfast wrap','wrap','O'],['French toast','waffle','O']],
 [['Tomato','apple','R'],['Bell pepper','pepper','G'],['Onion','onion','P'],['Carrot','carrot','O'],['Olives','grapes','G'],['Corn on the cob','pineapple','Y'],['Broccoli','broccoli','G'],['Radish','carrot','R'],['Eggplant','eggplant','P'],['Mushroom','mushroom','T'],['Garden salad','bowl','G'],['Baked potato','potato','T']],
 [['Cherry lollipop','lollipop','R'],['Lemon drop','lemon','Y'],['Candy swirl','swirl','P'],['Gummy bears','gummies','G'],['Chocolate bar','chocolate','K'],['Striped candy cane','cane','R'],['Popsicle','popsicle','B'],['Berry bonbons','cherries','V'],['Candy rings','ring','V'],['Marshmallow','macaron','C'],['Frosted cupcake','cupcake','P'],['Rainbow fudge','cake','B']],
 [['Mint tea','cup','G'],['Lemon tea','cup','Y'],['Peach tea','drink','O'],['Cherry scones','tart','R'],['Tea biscuits','cookie','T'],['Crescent biscuit','croissant','T'],['Pineapple cake','cake','Y'],['Matcha macaron','macaron','G'],['Lemon shortbread','cookie','Y'],['Plum tart','tart','P'],['Berry yogurt','bowl','P'],['Ginger loaf','loaf','T']],
 [['Tomato pizza','pizza','R'],['Sushi roll','sushi','O'],['Pasta platter','pasta','R'],['Dumplings','dumplings','C'],['Big burger','burger','R'],['Chicken taco','taco','O'],['Fruit platter','fruitplate','Y'],['Garlic bread','loaf','G'],['Chocolate sundae','sundae','K'],['Garden sandwich','sandwich','G'],['Cheese board','cheese','Y'],['Celebration cake','cake','V']]
];
function freshRecipeArt(world,recipe,seed=0,sizeOverride=0){
 const [name,form,main]=FRESH_RECIPES[world][recipe],size=sizeOverride||[17,19,21,23,25,27,29][world],board=Array(size*size).fill(null),r=rng((world+1)*73471+recipe*977+seed);
 const shade={R:'V',V:'C',O:'Y',Y:'C',G:'D',D:'G',B:'P',P:'V',C:'T',T:'Y',K:'T'}[main];
 function draw(c,fn){for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(fn((x+.5)*25/size,(y+.5)*25/size))board[y*size+x]=c}
 function e(c,x,y,rx,ry){draw(c,(u,v)=>((u-x)/rx)**2+((v-y)/ry)**2<=1)}
 function box(c,x,y,w,h){draw(c,(u,v)=>u>=x&&u<x+w&&v>=y&&v<y+h)}
 function ln(c,x,y,X,Y,w=1){draw(c,(u,v)=>{let t=Math.max(0,Math.min(1,((u-x)*(X-x)+(v-y)*(Y-y))/((X-x)**2+(Y-y)**2||1)));return (u-x-t*(X-x))**2+(v-y-t*(Y-y))**2<(w/2)**2})}
 function p(c,pts){draw(c,(x,y)=>{let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[i],[c,d]=pts[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside}return inside})}
 function leaf(x,y){p('D',[[x-3,y],[x,y-2.7],[x+3,y-1],[x+1,y+1]]);ln('G',x-2,y,x+2,y-1,.8)}
 function fruit(c,x,y,rx=2.1){e(c,x,y,rx,rx*.95);e(c==='R'?'V':'C',x-rx*.38,y-rx*.35,rx*.26,rx*.24)}
 function crumbs(x,y,w,h,n,c){for(let i=0;i<n;i++)e(c,x+r()*w,y+r()*h,.55,.55)}
 function plate(){e('B',12.5,13,11.6,10.6);e('C',12.5,13,10.3,9.1)}
 function bread(c='T'){p('K',[[3,7],[5,4],[20,4],[22,7],[21,22],[4,22]]);p(c,[[4,7],[6,5],[19,5],[21,7],[20,21],[5,21]]);p('C',[[6,8],[7,6],[18,6],[19,8],[18,19],[7,19]])}
 function ring(c,x,y,rx,ry){e('T',x,y,rx,ry);e(c,x,y-.4,rx-.7,ry-.7);e(null,x,y,rx*.4,ry*.4)}
 switch(form){
 case 'apple':e('D',12.5,13.3,9,8.6);e(main,8.7,12,5.7,7);e(main,16.5,12,5.7,7);e(main,12.5,15.4,8.1,6.7);e(shade,7,10,1.7,3.1);ln('T',12,7,13,2,1.3);leaf(16,4.2);break;
 case 'pear':e('D',12.5,16,8.4,7);e(main,12.5,15.5,7.8,6.4);e(main,12,9,4.9,6.7);e('Y',9.2,12.8,1.7,4.1);ln('T',12,4,13.5,1.5,1.1);leaf(15,3.5);break;
 case 'citrus':e('O',12.5,12.5,10,10);e('C',12.5,12.5,8.9,8.9);e(main,12.5,12.5,7.9,7.9);for(let i=0;i<8;i++){let t=i*Math.PI/4;ln('C',12.5,12.5,12.5+Math.cos(t)*8,12.5+Math.sin(t)*8,.7)}e('Y',12.5,12.5,1.2,1.2);break;
 case 'cherries':fruit(main,7,16,5.5);fruit(main,18,16,5.5);ln('D',7,11,12.5,3,1.2);ln('D',18,11,12.5,3,1.2);leaf(15,4);break;
 case 'grapes':for(let y=0;y<4;y++)for(let x=0;x<4-y;x++){let X=5.6+y*2.3+x*4.5,Y=7+y*4.2;e(shade,X,Y,3,3);fruit(main,X,Y,2.7)}leaf(12,3.7);break;
 case 'banana':p('O',[[3,6],[6,5],[10,13],[15,16],[21,13],[23,15],[22,19],[16,23],[9,20],[4,15]]);p(main,[[4,7],[6,6],[10,12],[15,15],[22,14],[21,18],[15,21],[9,18],[6,13]]);ln('C',6,9,9,15,1);ln('C',9,15,15,18,1);box('T',3,5,2,2);box('T',21,13,2,2);break;
 case 'pineapple':e('O',12.5,14.5,7.7,8.6);e(main,12.5,14.5,6.8,7.9);for(let i=0;i<5;i++){ln('O',6,8+i*2.8,18,12+i*2.8,.85);ln('O',18,8+i*2.8,6,12+i*2.8,.85)}p('D',[[7,7],[6,2],[10,5],[12,1],[14,5],[19,2],[18,7]]);ln('G',12,2,12,7,.8);break;
 case 'lemon':p('O',[[2,12],[5,8],[7,5],[14,4],[20,8],[23,12],[20,16],[17,20],[10,21],[5,17]]);e(main,12.5,12.5,9,7.5);e(shade,7.8,10,2,3);if(world!==4)leaf(18,5);break;
 case 'dragon':p('R',[[4,8],[13,3],[22,8],[21,20],[12,23],[3,19]]);p(main,[[5,8],[13,4],[21,8],[20,18],[12,21],[4,18]]);e('C',12.5,13,6.7,6.4);for(let i=0;i<17;i++){let t=r()*Math.PI*2,rx=r()*5.4;e('K',12.5+Math.cos(t)*rx,13+Math.sin(t)*rx,.5,.5)}leaf(5,9);leaf(20,16);break;
 case 'plum':case 'peach':case 'mango':e(form==='mango'?'R':shade,12.5,14,9,8.4);e(main,12,13.5,8.5,7.9);e(form==='mango'?'Y':shade,8.1,10.4,2.5,3);ln(form==='peach'?'R':shade,13.2,9,14.3,16,1.1);if(form==='mango')e('Y',16.5,16.5,3.5,3.5);ln('T',12,7,13,3,1);leaf(16,4);break;
 case 'cupcake':p('T',[[4,12],[21,12],[19,22],[6,22]]);for(let i=0;i<5;i++)ln('Y',6+i*3,13,7+i*2.5,21,.9);e(main,12.5,11,9,5);e(shade,12.5,7.5,6.8,4.4);e(main,12.5,4.6,4.4,2.6);fruit('R',13,2.8,1.7);crumbs(7,8,11,4,10,'C');break;
 case 'croissant':e('T',12.5,13,10.5,7.9);e('Y',12.5,12.3,9.6,6.9);e(null,12.5,18,5.5,5.4);for(let i=0;i<4;i++){let x=6+i*4;ln('O',x,7+i%2,x+1,14,1.2)}ln('C',9,7,16,7,1);break;
 case 'swirl':e('T',12.5,13,10,9);e(main==='P'?'V':'Y',12.5,12.5,9,8);for(let i=0;i<54;i++){let t=i*.29,rr=i*.145;e(main,12.5+Math.cos(t)*rr,12.5+Math.sin(t)*rr,.85,.85)}break;
 case 'tart':e('T',12.5,13,10.5,9.3);e('Y',12.5,13,9.3,8.2);e('C',12.5,13,8.3,7.4);for(let i=0;i<7;i++){let t=i*Math.PI*2/7;fruit(main,12.5+Math.cos(t)*5.6,13+Math.sin(t)*5.2,2.25)}fruit(main,12.5,13,2.6);break;
 case 'ring':ring(main==='V'?'V':'Y',12.5,12.5,10,9);if(main==='V'){for(let i=0;i<9;i++){let t=i*Math.PI*2/9;e('C',12.5+Math.cos(t)*7.3,12.5+Math.sin(t)*6.7,.7,.7)}}else crumbs(5.5,6.4,13,2.3,12,'C');break;
 case 'loaf':p('K',[[2,14],[17,4],[22,6],[24,11],[8,22],[3,20]]);p('T',[[3,13],[17,5],[22,7],[23,11],[7,21],[4,19]]);p('Y',[[4,13],[17,6],[21,8],[21,10],[7,19]]);for(let i=0;i<4;i++)ln('C',5+i*4,12-i*2,8+i*4,15-i*2,1.7);if(main==='G')for(let i=0;i<5;i++)e('G',6+i*3,14-i*1.1,.8,.6);break;
 case 'cookie':e('T',12.5,12.5,10,10);e(main==='K'?'T':'Y',12.5,12,9.2,9.2);for(let i=0;i<18;i++){let t=r()*Math.PI*2,rr=r()*8;e(main==='K'?'K':'T',12.5+Math.cos(t)*rr,12+Math.sin(t)*rr,.9,.8)}break;
 case 'macaron':e(main,12.5,9,9.4,5.2);e(shade,11,7.5,5.8,2.5);box('C',3.4,10.5,18.2,3.7);e(main,12.5,16,9.4,5.1);ln(shade,5,17,20,17,.9);break;
 case 'pretzel':ln('T',6,16,12.5,21,4);ln('T',12.5,21,19,16,4);e('T',7,9,5.5,6.2);e(null,7,9,2.6,3.2);e('T',18,9,5.5,6.2);e(null,18,9,2.6,3.2);ln('Y',5,7,20,17,3);ln('T',20,7,5,17,3.2);for(let i=0;i<6;i++)box('C',5+i*2.8,8+i%3*3,.7,.7);break;
 case 'toast':bread();if(main==='G'){e('D',12.5,12,6.1,7);e('G',12.5,11.6,5.1,6);e('Y',12.5,13.4,2.1,2.1)}else{e(main,12.5,12.5,6.5,5.9);e(shade,9.5,10,2,1.7);if(main==='Y')box('C',10,10,6,4)}break;
 case 'cake':p('T',[[3,10],[16,3],[22,8],[22,20],[3,22]]);p(main,[[3,10],[16,3],[22,8],[6,13]]);p('C',[[3,13],[22,9],[22,11],[3,16]]);p(main,[[3,16],[22,12],[22,15],[3,19]]);p('C',[[3,20],[22,16],[22,18],[3,22]]);fruit('R',12,7,1.8);fruit('R',17,6,1.65);break;
 case 'egg':e('T',12.5,13,11,8.2);e('C',9,11.5,7,5.8);e('C',17,14,6,5.2);e('O',9,11.5,3.5,3.4);e('Y',9,11,3,2.8);if(main==='T'){p('R',[[14,8],[17,7],[22,17],[19,19]]);ln('T',16,9,20,17,1.7)}else{e('O',17,14,2.8,2.8);e('Y',17,13.6,2.3,2.3)}break;
 case 'pancakes':for(let i=0;i<3;i++){e('T',12.5,19-i*3.5,10,4.6);e('Y',12.5,17.6-i*3.5,9.8,3.8)}e('T',12,10,6.5,2.5);box('C',10,7.5,5,3);fruit(main,6,10,2.2);fruit(main,19,12,2.2);break;
 case 'waffle':if(main==='O'){bread('T');p('Y',[[7,9],[17,8],[18,17],[7,18]]);ln('T',7,10,18,16,1.3);ln('T',8,14,16,8,1.3);box('C',10,10,5,4);fruit('R',17,17,2);break}p('T',[[3,6],[19,4],[23,18],[7,22]]);p('Y',[[4,7],[18,5],[22,17],[8,21]]);for(let i=0;i<4;i++){ln('O',5+i*4,7-i*.5,9+i*4,19-i*.7,1.4);ln('T',5+i*.8,8+i*3.2,20+i*.7,6+i*3.2,1.2)}box('C',10,9,5,4);fruit('R',19,16,2);break;
 case 'bowl':e('B',12.5,14,10.7,6.8);p('B',[[2,12],[23,12],[21,19],[17,22],[8,22],[4,19]]);e('C',12.5,12,10.5,5.1);e(main==='G'?'D':'Y',12.5,12,9.2,4.1);for(let i=0;i<9;i++)fruit(i%3===0?'C':main,6+i%4*4,10+Math.floor(i/4)*2,1.45);ln('C',6,16,8,19,1.4);break;
 case 'burger':e('T',12.5,7.8,10.4,5.6);e('Y',12.5,7.1,9.6,4.6);crumbs(6,5,12,3,12,'C');p('G',[[2,11],[6,12],[9,10],[13,12],[16,10],[20,12],[23,11],[22,14],[3,14]]);box('R',3,14,19,2);p('Y',[[3,16],[22,16],[18,19],[7,18]]);box('K',2,18,21,2);e('T',12.5,21,10.3,2.8);break;
 case 'drink':p('B',[[5,5],[20,5],[18,22],[7,22]]);p(main,[[6,6],[19,6],[17,21],[8,21]]);e(shade,12.5,6,7,2.3);ln('C',7,8,9,19,1.1);ln('R',15,7,20,1.8,1.3);fruit('R',7,5,2.4);break;
 case 'wrap':p('T',[[3,10],[16,3],[21,7],[23,17],[9,23],[4,19]]);p('C',[[5,10],[16,5],[20,8],[21,16],[9,21],[5,18]]);p('G',[[11,7],[17,4],[21,7],[17,11]]);p('O',[[13,8],[18,5],[21,8],[17,10]]);ln('T',6,15,16,11,1.1);break;
 case 'pepper':e('D',8,14,4.7,8);e('D',17,14,4.7,8);e(main,12.5,14,6,8);e(main,8,13,4.4,6.4);e('Y',7,12,1.3,3.8);ln('D',12,7,13,2.5,2.3);break;
 case 'onion':e('P',12.5,14,9,8.5);e('V',12.5,14,7.6,7.1);e('C',12.5,14,5.9,5.5);e('V',12.5,14,4.2,3.5);e('C',12.5,14,2.5,1.8);p('T',[[9,7],[12,2],[16,7]]);break;
 case 'carrot':p(main,[[5,6],[19,6],[16,14],[11,23],[8,18],[6,13]]);p(shade,[[6,7],[11,7],[10,19],[7,13]]);for(let i=0;i<4;i++)ln('T',7+i*.7,9+i*3,12+i*.4,10+i*3,.8);p('D',[[8,7],[5,2],[10,4],[12,1],[14,5],[19,2],[16,7]]);break;
 case 'broccoli':p('G',[[10,10],[15,10],[15,22],[9,22]]);for(let i=0;i<5;i++){let x=5+i*3.8,y=8+Math.abs(2-i);e('D',x,y,4,5);e('G',x-.5,y-.5,2.9,3.6);crumbs(x-1.5,y-2,3,3,5,'D')}break;
 case 'eggplant':e('P',12.5,15,7.6,8);e(main,11,14,6,7);e('V',9,11,1.6,3.4);p('D',[[5,8],[8,5],[12,4],[18,6],[20,9],[15,8],[12,11],[9,8]]);ln('D',12,5,13,2,1.3);break;
 case 'mushroom':p('T',[[10,11],[15,11],[17,21],[14,23],[8,22]]);p('C',[[11,12],[14,12],[15,21],[10,21]]);e('K',12.5,10,10.2,4.8);p(main,[[2,10],[5,5],[9,3],[16,3],[21,6],[23,10],[20,13],[5,13]]);e('Y',8,7,2.5,1.5);break;
 case 'potato':e('T',12.5,13,10,7.5);e('Y',12.3,12.3,9,6.6);p('C',[[5,11],[12,7],[20,11],[12,16]]);box('Y',10,10,5,2.5);crumbs(7,10,10,4,12,'G');break;
 case 'lollipop':e('T',12.5,9.3,8,8);e(main,12.5,9,7.3,7.3);for(let i=0;i<38;i++){let t=i*.3,rr=i*.16;e(shade,12.5+Math.cos(t)*rr,9+Math.sin(t)*rr,.7,.7)}box('C',11.6,17,1.8,7);break;
 case 'gummies':for(const [x,y,c] of [[7,8,main],[17,17,'R']]){e(c,x,y,3.9,4.2);e(c,x-2.9,y-3.4,1.8,1.8);e(c,x+2.9,y-3.4,1.8,1.8);e(c,x,y+3,4.4,4.6);e('Y',x-1,y+2,1,1.2);e('K',x-1.3,y-1.4,.5,.5);e('K',x+1.3,y-1.4,.5,.5)}break;
 case 'chocolate':p('T',[[5,3],[20,3],[20,21],[5,23]]);box(main,5,3,15,18);for(let y=0;y<4;y++)for(let x=0;x<3;x++){box('T',6+x*4.5,4+y*4,3.7,3.4);box('K',6.6+x*4.5,4.5+y*4,2.8,2.6)}p('V',[[4,16],[12,19],[20,15],[21,22],[4,23]]);break;
 case 'cane':e('R',12.5,8,7,6.5);e(null,12.5,8.8,3.5,3.2);box(null,5,9,8,6);box('R',15.7,8,4,15);for(let i=0;i<4;i++)ln('C',16,9+i*4,20,11+i*4,1.8);ln('C',8,3,11,6,1.5);ln('C',14,2,16,6,1.5);break;
 case 'popsicle':box('T',11,18,3,5);e(main,12.5,7.6,6.6,5.8);box(main,6,7,13,11);box('P',6,12,13,3);box('V',6,15,13,3);ln('C',8,7,8,16,1.1);break;
 case 'cup':e('B',19,12,4.8,4.8);e(null,19,12,2.5,2.5);p('B',[[3,8],[19,8],[18,18],[15,21],[7,21],[4,18]]);e('T',11,8,8,2.8);e(main==='G'?'G':'O',11,8,6.9,1.8);ln('C',5,11,6,17,1.3);if(main==='Y'){e('Y',15,6,3,3);e('C',15,6,2.3,2.3);ln('Y',13,6,17,6,.7);ln('Y',15,4,15,8,.7)}else leaf(13,7);break;
 case 'pizza':p('T',[[2,4],[23,4],[20,9],[13,23]]);p('Y',[[4,6],[21,6],[13,21]]);for(const [x,y] of [[8,9],[17,9],[12,14],[13,18]])fruit(main,x,y,1.7);for(const [x,y] of [[11,8],[15,11],[10,13]])box('G',x,y,1.5,1.3);break;
 case 'sushi':for(const [x,y] of [[7,7],[18,7],[7,18],[18,18]]){e('D',x,y,5.2,5.1);e('K',x,y,4.5,4.5);e('C',x,y,3.7,3.7);e(main,x,y,2.6,2.5);box('G',x-1,y-1,2,2)}break;
 case 'pasta':plate();e('O',12.5,13,8.4,6.8);for(let i=0;i<7;i++){let y=7+i*1.7;ln('Y',5,y,10,y+1,1);ln('Y',10,y+1,15,y-1,1);ln('Y',15,y-1,20,y,1)}for(const [x,y] of [[8,11],[15,9],[17,15],[11,17]])fruit(main,x,y,2);leaf(12,12);break;
 case 'dumplings':plate();for(const [x,y] of [[8,8],[17,10],[10,17]]){e('T',x,y,4.7,3.8);p('C',[[x-4,y],[x,y-4.5],[x+4,y],[x+3,y+2],[x-3,y+2]]);ln('Y',x,y-3.4,x-2,y+1,.8);ln('Y',x,y-3.4,x+2,y+1,.8)}leaf(18,19);break;
 case 'taco':e('T',12.5,13,10.6,7.6);e('Y',12.5,12.5,9.7,7);p('G',[[3,12],[6,8],[10,10],[13,7],[18,10],[22,9],[21,14],[4,14]]);for(let i=0;i<5;i++)fruit(i%2?'R':main,6+i*3.3,12,1.4);p('Y',[[3,14],[21,14],[20,18],[16,20],[8,20],[4,17]]);break;
 case 'fruitplate':plate();fruit('R',7,8,3.8);fruit('O',18,8,3.9);fruit('P',7,17,3.7);fruit('G',17,17,3.5);leaf(15,12);break;
 case 'sundae':p('B',[[3,12],[22,12],[18,19],[14,21],[14,22],[19,23],[6,23],[11,22],[11,21],[7,19]]);e('V',7,10,4.7,4.3);e('C',18,10,4.8,4.3);e(main,12.5,6.5,5.3,4.5);for(let i=0;i<4;i++)ln('T',8+i*2,5+i%2,9+i*2,9,1);fruit('R',12.5,2.8,1.9);break;
 case 'sandwich':p('T',[[2,15],[11,4],[23,11],[23,19],[8,23]]);p('C',[[3,14],[11,6],[22,12],[8,17]]);p('G',[[3,16],[8,18],[22,13],[22,15],[8,20]]);p('R',[[4,18],[8,20],[22,16],[22,18],[8,22]]);p('Y',[[8,20],[21,17],[23,18],[16,20],[13,23]]);break;
 case 'cheese':p('T',[[3,9],[17,3],[23,9],[23,20],[3,22]]);p('Y',[[4,9],[17,4],[22,9],[4,13]]);p('O',[[4,13],[22,10],[22,19],[4,21]]);for(const [x,y] of [[8,9],[16,7],[8,16],[15,14],[19,18]])e('T',x,y,1.35,1.25);break;
 }
 // World-specific plates/garnishes, not a uniform background on every board.
 if(world===5&&form!=='cup'&&form!=='drink'){e('P',3.5,20.5,1.4,1.4);leaf(21,21)}
 if(seed%2)for(let y=0;y<size;y++)for(let x=0;x<Math.floor(size/2);x++){const i=y*size+x,j=y*size+size-1-x;[board[i],board[j]]=[board[j],board[i]]}
 return {board,size,name,world:WORLDS[world][0]};
}

function makeRecipe(world,recipe,seed=0,sz=0,legacy=false){
 const art=(legacy?recipeArt:freshRecipeArt)(world,recipe,seed,sz),{board}=art,r=randomRecipe(world,recipe,seed),temp=board.slice(),parts=[],locks={};
 // All locks depend on an initially accessible key pixel, so no circular lock is possible.
 if(world>=5){const open=accessible(temp),key=open[0],candidates=open.filter(i=>i!==key&&temp[i]!==temp[key]);for(const i of candidates.filter((_,j)=>j%5===0).slice(0,7))locks[i]=key}
 while(temp.some(Boolean)){
  const options=[...new Set(accessible(temp,locks).map(i=>temp[i]))];if(!options.length)throw Error('Recipe has no accessible color');
  const color=options[Math.floor(r()*options.length)],limit=legacy?8+world*2+Math.floor(r()*10):10+world*2+Math.floor(r()*9);let n=0;
  while(n<limit){const i=accessible(temp,locks).find(i=>temp[i]===color);if(i===undefined)break;temp[i]=null;n++}
  parts.push({color,n})
 }
 const solution=[];for(let i=0;i<parts.length;i++){const t={...parts[i]};if(world>=2&&i+1<parts.length&&parts[i+1].color!==t.color&&(i+world)%4===0)t.next={...parts[++i]};solution.push(t)}
 const lanes=Array.from({length:legacy?(world>=3?5:4):(world>=3||world===2&&recipe>=6?5:world===0&&recipe<4?3:4)},()=>[]);solution.forEach((t,i)=>lanes[i===0?0:Math.floor(r()*lanes.length)].push({...t,next:t.next?{...t.next}:undefined,id:i}));
 return {...art,locks,lanes,solution,slots:legacy?(world>=4?2:3):(world===0&&recipe<6?4:world>=5||world===4&&recipe>=6?2:3),total:board.filter(Boolean).length,covered:legacy?world>=3:world>=4||world===3&&recipe>=6,mystery:legacy?world>=4:world>=5||world===4&&recipe>=6}
}
function randomRecipe(w,k,s){return rng(Math.imul(w+1,91921)^Math.imul(k+1,8797)^Math.imul(s,9137))}
function buildEndless(spec){
 if(spec.startsWith('climb:')){
 const [,seed,step]=spec.split(':').map(Number),w=Math.min(6,Math.floor((step-1)/2));
 return {...makeRecipe(w,seed%12,seed,Math.min(29,16+step)),endless:true,step}
 }
 const [mode,seedStr,edition]=spec.split(':'),seed=Number(seedStr)>>>0,r=rng(seed),w=mode==='easy'?Math.floor(r()*2):mode==='hard'?5+Math.floor(r()*2):2+Math.floor(r()*3),k=Math.floor(r()*12);return {...makeRecipe(w,k,seed,mode==='easy'?17:mode==='hard'?29:23,edition!=='v21'),endless:true}}

function buildBig(level){return makeBig(level-48,level*871+941)}
function makeBig(k,seed,mirror=false){
 const {board,size,name}=bigArt(k),random=rng(seed),parts=[];
 if(mirror)for(let y=0;y<size;y++)for(let x=0;x<Math.floor(size/2);x++){const a=y*size+x,b=y*size+size-1-x;[board[a],board[b]]=[board[b],board[a]]}
 const temp=board.slice();
 while(temp.some(Boolean)){
  const opts=[...new Set(accessible(temp).map(i=>temp[i]))];if(!opts.length)throw Error('No accessible pixel');
  const color=opts[Math.floor(random()*opts.length)],target=(k<6?12:k<12?15:18)+Math.floor(random()*13);let n=0;
  while(n<target){const i=accessible(temp).find(i=>temp[i]===color);if(i===undefined)break;temp[i]=null;n++}
  parts.push({color,n})
 }
 const solution=[];
 for(let i=0;i<parts.length;i++){const t={...parts[i]};if(k>=2&&i+1<parts.length&&parts[i+1].color!==t.color&&(i+k)%(k<12?4:3)===0)t.next={...parts[++i]};solution.push(t)}
 const lanes=Array.from({length:k<6?4:5},()=>[]);solution.forEach((t,i)=>lanes[i===0?0:Math.floor(random()*lanes.length)].push({...t,next:t.next?{...t.next}:undefined,id:i}));
 return {board,size,lanes,solution,name,slots:k<6?3:2,total:board.filter(Boolean).length,covered:k>=6};
}

function dayIndex(date){return Math.floor(Date.parse(date+'T00:00:00Z')/86400000)}
function dayKey(index){return new Date(index*86400000).toISOString().slice(0,10)}
function localDay(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function buildDaily(date){
 const d=dayIndex(date);if(!Number.isFinite(d))throw Error('Invalid daily date');
 const k=((d%BIG_NAMES.length)+BIG_NAMES.length)%BIG_NAMES.length;
 const b=makeBig(k,Math.imul(d,7919)^0x31415926,!!(d%2));
 return {...b,daily:true,date,covered:true}
}
function dailyStreak(records,today){let d=dayIndex(today);if(!records[dayKey(d)])d--;let n=0;while(records[dayKey(d)]){n++;d--}return n}
function artPreview(level,legacy=false){if(specialArt(level))return banquet(level);if(level>=250)return gardenArt(level);if(level>=152){const k=level-152,i=k*31%84;return freshRecipeArt(Math.floor(i/12),i%12,121+k*371,17+Math.floor(k/14))}return level>=68?(legacy?recipeArt:freshRecipeArt)(Math.floor((level-68)/12),(level-68)%12):level<48?classicArt(level):bigArt(level-48)}
function bestStreak(records){let best=0,run=0,last=-Infinity;for(const day of Object.keys(records).sort()){const d=dayIndex(day);if(!Number.isFinite(d))continue;run=d===last+1?run+1:1;last=d;best=Math.max(best,run)}return best}
function achievementList(done,records,dailyRecords,total=TOTAL){
 const n=done.size,cl=Object.values(records).filter(r=>r.clean).length,ds=bestStreak(dailyRecords),big=[...done].filter(i=>i>=48&&i<60).length,chef=[...done].filter(i=>i>=60&&i<68).length;
 return [
  {id:'first',icon:'✿',name:'First Picnic',goal:'Clear your first puzzle',count:n,target:1},
  {id:'ten',icon:'✦',name:'Picnic Regular',goal:'Collect 10 pictures',count:n,target:10},
  {id:'twentyfive',icon:'◆',name:'Art Collector',goal:'Collect 25 pictures',count:n,target:25},
  {id:'fifty',icon:'✹',name:'Grand Picnic',goal:'Collect 50 pictures',count:n,target:50},
  ...[150,250,375,450].map(target=>({id:'album'+target,icon:'◆',name:['Silver Spoon','Golden Basket','Festival Chef','Royal Picnic'][[150,250,375,450].indexOf(target)],goal:'Collect '+target+' pictures',count:n,target})),
  {id:'garden',icon:'✿',name:'Garden Tour',goal:'Clear a puzzle in each new world',count:gardens.filter((_,j)=>[...done].some(i=>i>=250&&Math.floor((i-250)/25)===j)).length,target:10},
  {id:'all',icon:'♛',name:'Full Collection',goal:'Collect every picture',count:n,target:total},
  {id:'big',icon:'●',name:'Big Appetite',goal:'Clear all Big Picnic puzzles',count:big,target:12},
  {id:'chef',icon:'♨',name:'Master Chef',goal:'Clear all Chef’s Table puzzles',count:chef,target:8},
  {id:'worlds',icon:'✿',name:'World Traveler',goal:'Complete a new recipe world',count:WORLDS.filter((_,w)=>Array.from({length:12},(_,i)=>68+w*12+i).every(i=>done.has(i))).length,target:1},
  {id:'hundred',icon:'✦',name:'Century Picnic',goal:'Collect 100 pictures',count:n,target:100},
  {id:'perfect',icon:'★',name:'Perfect Picnic',goal:'Earn 5 perfect clears',count:cl,target:5},
  {id:'daily',icon:'☀',name:'Daily Habit',goal:'Complete 3 daily puzzles in a row',count:ds,target:3},
  {id:'week',icon:'☼',name:'Picnic Week',goal:'Complete 7 daily puzzles in a row',count:ds,target:7}
 ]
}
// Shortest walk on the open plate and cleared pixels. One-cell border permits
// ants to walk around the picture from the serving tray at the bottom.
function antPath(board,target){
 const n=Math.sqrt(board.length),w=n+2,goal=(Math.floor(target/n)+1)*w+target%n+1,start=(w-1)*w+Math.floor(w/2),prev=new Int32Array(w*w);prev.fill(-1);prev[start]=start;const q=[start];
 function pass(i){const x=i%w,y=Math.floor(i/w);return x===0||y===0||x===w-1||y===w-1||!board[(y-1)*n+x-1]||i===goal}
 for(let k=0;k<q.length&&prev[goal]===-1;k++){const i=q[k],x=i%w,y=Math.floor(i/w);for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<w-1?i+w:-1])if(j>=0&&prev[j]===-1&&pass(j)){prev[j]=i;q.push(j)}}
 if(prev[goal]===-1)return [[target%n,Math.floor(target/n)]];
 const path=[];for(let i=goal;;i=prev[i]){path.push([i%w-1,Math.floor(i/w)-1]);if(i===start)break}return path.reverse()
}

function reserveMarch(path,earliest,step,reservations,release,size){
 let start=earliest,changed=true;const gap=step*2.35;
 while(changed){changed=false;
  for(let j=0;j<path.length;j++){
   const [x,y]=path[j],key=x+','+y,at=start+j*step,i=y*size+x;
   if(x>=0&&x<size&&y>=0&&y<size&&release.has(i)){
    const min=release.get(i)+step*.75-j*step+.01;if(min>start){start=min;changed=true;break}
   }
   for(const prior of reservations.get(key)||[]){if(at+gap>prior.from&&at-gap<prior.to){start=prior.to+gap-j*step+.01;changed=true;break}}
   if(changed)break;
  }
 }
 const arrival=start+(path.length-1)*step;
 for(let j=0;j<path.length;j++){const key=path[j].join(','),at=start+j*step;const list=reservations.get(key)||[];list.push({from:at,to:at+(j===path.length-1?step*2:0)});reservations.set(key,list)}
 return {start,arrival};
}

const trails=['Frost Fair','Rainbow Café','Key Kitchen','Double Helpings','Snow Day','Treasure Tarts','Final Feast'];
function specialArt(id){return id>=0&&((id+1)%25===0||id>=300&&id%5===0)}
function banquet(id){
 const boss=(id+1)%25===0,idx=boss?(id+1)/25-1:(id-300)/5;
 const form=idx%10,v=Math.floor(idx/10)+(boss?4:0),size=boss?31+2*Math.floor(idx/7):21+v*2;
 const main='RVGPBO'[v],name=['Cherry','Rose','Matcha','Plum','Blueberry','Mango'][v]+' '+['waffle','parfait','crepe','tart','macarons','milkshake','pancakes','meringue','bento','fondue'][form],board=Array(size*size).fill(null),r=rng(id*811);
 function draw(c,fn){for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(fn((x+.5)*25/size,(y+.5)*25/size))board[y*size+x]=c}
 function e(c,x,y,rx,ry){draw(c,(u,v)=>((u-x)/rx)**2+((v-y)/ry)**2<=1)}
 function box(c,x,y,w,h){draw(c,(u,v)=>u>=x&&u<x+w&&v>=y&&v<y+h)}
 function ln(c,x,y,X,Y,w=1){draw(c,(u,v)=>{let t=Math.max(0,Math.min(1,((u-x)*(X-x)+(v-y)*(Y-y))/((X-x)**2+(Y-y)**2||1)));return (u-x-t*(X-x))**2+(v-y-t*(Y-y))**2<(w/2)**2})}
 function p(c,pts){draw(c,(x,y)=>{let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[i],[c,d]=pts[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside}return inside})}
 function leaf(x,y){p('D',[[x-3,y],[x,y-2.7],[x+3,y-1],[x+1,y+1]]);ln('G',x-2,y,x+2,y-1,.8)}
 function fruit(c,x,y,rx=2.1){e(c,x,y,rx,rx*.95);e(c==='R'?'V':'C',x-rx*.38,y-rx*.35,rx*.26,rx*.24)}
 function crumbs(x,y,w,h,n,c){for(let i=0;i<n;i++)e(c,x+r()*w,y+r()*h,.55,.55)}
 function plate(){e('B',12.5,13,11.6,10.6);e('C',12.5,13,10.3,9.1)}
 switch(form){
 case 0:plate();e('T',12,12,9,9);e('Y',12,12,8,8);draw('T',(x,y)=>(x-12)**2+(y-12)**2<60&&(x%3<.9||y%3<.9));box('C',10,10,5,4);fruit(main,7,8,3);fruit(main,16,16,3);break;
 case 1:box('B',8,22,9,1.5);box('B',11,17,3,6);for(let j=0;j<5;j++)e(['B',main,'C',main,'C'][j],12,16-2*j,5+j,3);for(let j=0;j<4;j++)fruit(main,6+j*4,6+j%2);break;
 case 2:p('T',[[2,8],[23,8],[13,24]]);p('Y',[[4,9],[21,8],[12,21]]);for(let j=0;j<4;j++)fruit(main,5+j*5,7+(j%2)*2,3);fruit('C',12,4,3);ln('K',8,15,17,12,1.5);break;
 case 3:e('T',12,13,11,10);e('C',12,12,10,9);for(let j=0;j<12;j++)fruit(main,12+7*Math.sin(j*.524),12+6*Math.cos(j*.524),2.4);fruit('Y',12,12,4);leaf(13,9);break;
 case 4:for(let j=0;j<3;j++){let x=10+j%2*4,y=19-j*7;e('K',x,y,8,4);e(main,x,y-1,8,3.5);box('C',x-8,y,16,1.5);crumbs(x-5,y-3,10,2,7,'Y')}break;
 case 5:ln('R',15,10,20,1,2);p('B',[[4,8],[21,8],[18,23],[7,23]]);p(main,[[6,10],[19,10],[17,22],[8,22]]);ln('C',8,12,10,20,1.5);for(let j=0;j<3;j++)e('C',12,9-j*2,10-j*3,2);fruit('R',12,3);break;
 case 6:for(let j=0;j<4;j++){e('T',12,18-j*3,11,4);e('Y',12,17-j*3,11,3)}e(main,12,8,8,3);box(main,6,8,2,9);box(main,14,8,3,6);fruit(main,9,5);fruit(main,14,4);break;
 case 7:plate();for(let j=0;j<5;j++){e(j%2?main:'C',12,18-3*j,10-j*1.6,3);crumbs(9,16-j*3,6,2,3,'Y')}fruit(main,12,4);break;
 case 8:box('K',1,3,23,19);box('T',2,4,21,17);for(let x of [7,18])for(let y of [8,17]){e('C',x,y,5,4);fruit(x===7&&y===8?'Y':main,x,y,3)}break;
 case 9:for(let x of [4,12,20]){ln('T',12,16,x,2,1.5);fruit(main,x,6,3)}e('R',12,17,10,6);e('C',12,14,11,4);e('K',12,14,10,3);fruit(main,10,13);break
 }
 leaf(16,5);
 if(boss){for(let x of [3,21]){fruit('Y',x,21,2.6);fruit(main,x,20,1.5)}}
 return {board,name,size,boss,world:boss?'★ Boss feast':gardens[Math.floor((id-250)/25)]}
}

function challenge(id,layer=0,artwork=null){
 const garden=!!artwork||id>=250,k=id-152,w=artwork?.boss?Math.min(6,Math.floor(id/75)):garden?Math.floor((id-250)/25):Math.floor(k/14),seed=121+k*371+layer*919,r=rng(seed),idx=(k*31+layer*17)%84;
 const art=artwork|| (garden?gardenArt(id):freshRecipeArt(Math.floor(idx/12),idx%12,seed,17+w));
 const board=art.board.slice(),ice={},solution=[],lanes=Array.from({length:w<3?4:5},()=>[]);
 if(garden){
 const cells=board.map((c,i)=>c?i:-1).filter(i=>i>=0);
 if(w!==2)cells.forEach((i,j)=>{if(j%8===0)ice[i]=w===0?'honey':w===1?'shell':j%16?'shell':'honey'});
 art.hidden=w>=2;art.garden=true
 }else if([0,4,6].includes(w))board.forEach((c,i)=>{if(c&&r()<.14)ice[i]=true});
 const temp={board,ice:{...ice},tray:[]},total=board.filter(Boolean).length+Object.keys(ice).length;
 let key=-1,keyMove;
 if([2,5,6].includes(w))key=accessible(board)[0];
 while(board.some(Boolean)){
  const open=accessible(board),wild=[1,4,5,6].includes(w)&&solution.length%6===0;
  const color=wild?'W':flavor(temp,open[Math.floor(r()*open.length)]),limit=wild?6:9+Math.floor(r()*11);
  let n=0;while(n<limit){const i=accessible(board).find(i=>wild||flavor(temp,i)===color);if(i===undefined)break;if(temp.ice[i])delete temp.ice[i];else board[i]=null;n++}
  const t={color,n,id:solution.length};solution.push(t);
  const count=lanes.length-(key>=0&&board[key]||key>=0&&!lanes.flat().length?1:0);
  let lane=!t.id?0:Math.floor(r()*count);
  if(key>=0&&!board[key]&&!temp.ice[key]&&keyMove===undefined)keyMove=t.id;
  if(key>=0&&t.id<=keyMove)lane%=lanes.length-1;
  if(key>=0&&t.id===keyMove+1)lane=lanes.length-1;
  lanes[lane].push({...t})
 }

 return {...art,edition:artwork?31:undefined,world:garden?art.world:trails[w],covered:garden&&w>=5||undefined,solution,lanes,total,slots:w<4?4:3,ice,key,layer,second:!garden&&!layer&&[3,6].includes(w),challenge:true}
}
function blocked(st,i){return st.key>=0&&!!st.board[st.key]&&i===st.lanes.length-1}
function freshState(b){return {board:b.board.slice(),lanes:JSON.parse(JSON.stringify(b.lanes)),tray:[],capacity:b.slots,...(b.locks?{locks:b.locks}:{}),...(b.challenge?{ice:{...b.ice},key:b.key,layer:b.layer}:{})}}

colors.W=['Rainbow','#9e63bd'];
function choose(state,lane){if(blocked(state,lane))return false;if(!state.lanes[lane]?.length||state.tray.length>=state.capacity)return false;if(state.armed){state.wildId=state.lanes[lane][0].id;delete state.armed}state.tray.push(state.lanes[lane].shift());return true}
function one(state,bite){let acc=accessible(state.board,state.locks);for(let j=0;j<state.tray.length;j++){let t=state.tray[j],i=acc.find(i=>t.id===state.wildId||t.color==='W'||flavor(state,i)===t.color);if(i===undefined&&(state.ice||state.wildId!=null)&&!state.board.includes(t.color)&&!(t.color==='K'&&Object.values(state.ice||{}).includes('shell')))i=acc[0];if(i!==undefined){if(bite)bite.wild=t.color==="W"||t.id===state.wildId;if(state.ice?.[i])delete state.ice[i];else state.board[i]=null;t.n--;if(t.n===0){if(t.next){t.color=t.next.color;t.n=t.next.n;delete t.next;t.phase=1}else state.tray.splice(j,1)}return i}}return -1}
const gardens=['Honey Hollow','Chocolate Coast','Secret Orchard','Soda Springs','Candy Canyon','Moon Market','Frosted Fields','Midnight Bakery','Festival Pier','Royal Banquet'];
function gardenArt(id){
 const k=id-250,w=Math.floor(k/25),form=k%10,v=Math.floor(k/10)%5,size=17+w+Math.floor(k%25/5),r=rng(id*13573),board=Array(size*size).fill(null);
 const main='RVGPB'[v],shade='VOKVB'[v],name=['Cherry','Peach','Kiwi','Grape','Blueberry'][v]+' '+['honey pot','dipped pop','fruit fan','bubble tea','candy twist','moon bun','snow cone','éclair','pinwheel','crown cake'][form];
 function draw(c,fn){for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(fn((x+.5)*25/size,(y+.5)*25/size))board[y*size+x]=c}
 function e(c,x,y,rx,ry){draw(c,(u,v)=>((u-x)/rx)**2+((v-y)/ry)**2<=1)}
 function box(c,x,y,w,h){draw(c,(u,v)=>u>=x&&u<x+w&&v>=y&&v<y+h)}
 function ln(c,x,y,X,Y,w=1){draw(c,(u,v)=>{let t=Math.max(0,Math.min(1,((u-x)*(X-x)+(v-y)*(Y-y))/((X-x)**2+(Y-y)**2||1)));return (u-x-t*(X-x))**2+(v-y-t*(Y-y))**2<(w/2)**2})}
 function p(c,pts){draw(c,(x,y)=>{let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[i],[c,d]=pts[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside}return inside})}
 function leaf(x,y){p('D',[[x-3,y],[x,y-2.7],[x+3,y-1],[x+1,y+1]]);ln('G',x-2,y,x+2,y-1,.8)}
 function fruit(c,x,y,rx=2.1){e(c,x,y,rx,rx*.95);e(c==='R'?'V':'C',x-rx*.38,y-rx*.35,rx*.26,rx*.24)}
 function crumbs(x,y,w,h,n,c){for(let i=0;i<n;i++)e(c,x+r()*w,y+r()*h,.55,.55)}
 function plate(){e('B',12.5,13,11.6,10.6);e('C',12.5,13,10.3,9.1)}
 switch(form){
 case 0:e('T',12,14,9,9);e('Y',12,14,8,8);box('T',5,4,14,4);box(main,4,3,16,3);box('C',4,11,16,6);fruit(main,12,14,3);leaf(15,11);break;
 case 1:box('T',11,15,3,9);e(main,12,9,7,7);box(main,5,9,14,10);draw('K',(x,y)=>y<8+Math.sin(x*1.3)&&board[Math.floor(y*size/25)*size+Math.floor(x*size/25)]);crumbs(8,4,8,3,10,'Y');ln('C',8,10,8,15,1.4);break;
 case 2:for(let j=-2;j<=2;j++){let x=12+j*4,y=4+j*j*1.6;ln('D',12,21,x,y,4);ln(main,12,19,x,y,3);fruit(main,x,y,2.2)}leaf(10,21);leaf(15,20);break;
 case 3:ln('D',13,10,18,1,2);p('C',[[3,6],[22,6],[19,23],[6,23]]);p(main,[[5,10],[20,10],[18,22],[7,22]]);box('T',2,6,21,2);for(let j=0;j<7;j++)e('K',8+j%4*3+(j>3?1:0),20-3*Math.floor(j/4),1.15,1.15);break;
 case 4:for(let x of [1,24])p('Y',[[x,6],[x,19],[12,12]]);e(main,12,12,8,8);draw('C',(x,y)=>(x-12)**2+(y-12)**2<60&&(x+y)%5<2);break;
 case 5:e('T',12,13,11,10);e('Y',12,12,10,9);for(let j=0;j<8;j++)e(main,12+6*Math.sin(j*.785),12+6*Math.cos(j*.785),2.6,2.6);fruit('R',12,12,3);break;
 case 6:p('T',[[4,11],[21,11],[12,24]]);e(main,12,9,9,7);box('C',3,12,18,2);crumbs(7,6,10,5,19,'C');fruit('R',12,3);break;
 case 7:plate();for(let y of [9,16]){e('T',12,y,10,3.6);e('K',12,y-1,9,2.7);for(let x=6;x<=18;x+=4)ln(main,x,y-2,x+2,y+1,1.6)}break;
 case 8:ln('T',12,12,12,24,2);for(let j=0;j<12;j++){let a=j*Math.PI/6;ln(j%2?main:'Y',12,11,12+8*Math.cos(a),11+8*Math.sin(a),4)}fruit('C',12,11,3);break;
 case 9:for(let j=0;j<3;j++){box(main,2+j*3,17-j*5,21-j*6,5);box('C',2+j*3,17-j*5,21-j*6,2)}for(let x of [9,12,15])fruit('Y',x,x===12?3:5,1.8)
 }
 if(k%25>=10){fruit(main,4,21);leaf(6,19)}
 if(k%25>=20)fruit('Y',21,4);
 return {board,name,size,world:gardens[w]}
}
function flavor(st,i){return st.ice?.[i]==='shell'?'K':st.board[i]}

const TOTAL=500;
function validSnapshot(info,st){
 if(!st||!Array.isArray(st.board)||st.board.length!==info.board.length||!Array.isArray(st.lanes)||st.lanes.length!==info.lanes.length||!Array.isArray(st.tray)||st.capacity!==info.slots+(st.extra===true?1:0)||st.tray.length>st.capacity)return false;
 if(st.wildId!=null&&(!Number.isInteger(st.wildId)||st.wildId< -1||st.wildId>=info.solution.length))return false;
 if(st.board.some((c,i)=>c!==null&&c!==info.board[i]))return false;
 if(JSON.stringify(st.locks||{})!==JSON.stringify(info.locks||{}))return false;
 const totals={},used=new Set();
 for(const c of st.board)if(c)totals[c]=(totals[c]||0)+1;
 if(info.challenge){if(st.key!==info.key||st.layer!==info.layer||!st.ice)return false;for(const i of Object.keys(st.ice)){if(!info.ice[i]||st.ice[i]!==info.ice[i]||!st.board[i])return false;totals[st.board[i]]++}}
 const available={};
 for(const t of [...st.tray,...st.lanes.flat()]){
 const src=t&&info.solution[t.id],part=t?.phase===1?src?.next:src;
 if(!part||!Number.isInteger(t.n)||t.n<1||!colors[t.color]||used.has(t.id)||part.color!==t.color||t.n>part.n)return false;
 if(t.phase!==1&&src.next){if(!t.next||t.next.color!==src.next.color||t.next.n!==src.next.n)return false;available[t.next.color]=(available[t.next.color]||0)+t.next.n}else if(t.next)return false;
 used.add(t.id);available[t.color]=(available[t.color]||0)+t.n
 }
 if(info.challenge||st.wildId!=null)return Object.values(totals).reduce((a,b)=>a+b,0)===Object.values(available).reduce((a,b)=>a+b,0);return Object.keys(colors).every(c=>(totals[c]||0)===(available[c]||0))
}
function hintMove(st){
 const clone=o=>JSON.parse(JSON.stringify(o));
 const options=st.lanes.map((l,i)=>l.length&&!blocked(st,i)?i:-1).filter(i=>i>=0).sort((a,b)=>st.lanes[a][0].id-st.lanes[b][0].id);
 const open=new Set(accessible(st.board,st.locks).map(i=>st.board[i]));
 for(const first of options){
  const v=clone(st);let lane=first;
  while(lane>=0&&choose(v,lane)){while(one(v)>=0){}if(!v.board.some(Boolean))return first;if(v.tray.length>=v.capacity)break;lane=v.lanes.map((l,i)=>l.length&&!blocked(v,i)?i:-1).filter(i=>i>=0).sort((a,b)=>v.lanes[a][0].id-v.lanes[b][0].id)[0]??-1}
 }
 let best=-1,score=-Infinity;for(const i of options){const v=clone(st);if(!choose(v,i))continue;let n=0;while(one(v)>=0)n++;if(v.tray.length>=v.capacity)continue;
 const moves=v.lanes.filter((l,j)=>l.length&&!blocked(v,j)&&accessible(v.board,v.locks).some(x=>v.board[x]===l[0].color||l[0].color==='W')).length;
 const value=moves*10+n-v.tray.length*15;if(value>score){score=value;best=i}}return best
}
if(typeof module!=='undefined')module.exports={build,choose,one,TOTAL,accessible,validSnapshot,hintMove,buildDaily,dailyStreak,dayKey,dayIndex,artPreview,achievementList,bestStreak,antPath,buildEndless,WORLDS,reserveMarch,challenge,freshState,blocked};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);let saved={};try{saved=JSON.parse(localStorage.getItem('picnic-v1')||'{}')}catch{}let level=Math.min(TOTAL-1,Math.max(-2,saved.level??0)),unlocked=Math.min(47,Math.max(level>=0&&level<48?level:0,saved.unlocked||0)),bigUnlocked=Math.min(59,Math.max(48,level>=48&&level<60?level:48,saved.bigUnlocked||48)),chefUnlocked=Math.min(67,Math.max(60,level>=60&&level<68?level:60,saved.chefUnlocked||60)),done=new Set(saved.done||[]),sound=saved.sound!==false,speed=[1,2,4].includes(saved.speed)?saved.speed:(saved.fast?2:1),state,info,history=[],busy=false,finished=false,ctx,run=0;const modal=$('modal');let date=localDay(),stats={},records=saved.records||{},dailyRecords=saved.dailyRecords||{};
let finishing=false;const thawing=new Set(),pendingVisuals=new Set(),marchReservations=new Map(),biteRelease=new Map();
let queued=[],haptics=saved.haptics!==false,skin=saved.skin||"classic",endlessSpec=saved.endlessSpec||"easy:1",endlessWins=saved.endlessWins||0;
const newWorldOpen=i=>i>=250?((i-250)%25===0||done.has(i)||done.has(i-1)):i>=152?((i-152)%14===0||done.has(i)||done.has(i-1)):i>=68&&((i-68)%12===0||done.has(i)||done.has(i-1));
const skins=[["classic","Classic",0],["striped","Striped",5],["spotted","Spotted",15],["gold","Golden collar",30],["glow","Glow",60]];
let checkpoint=null,progress=saved.progress&&typeof saved.progress==='object'?saved.progress:{},storageWarning=false;
function keyFor(l,d=localDay()){return l===-1?'daily:'+d:l===-2?'endless:'+d:'level:'+l}
for(const old of [saved.classicCheckpoint,saved.bigCheckpoint,saved.chefCheckpoint,saved.dailyCheckpoint,saved.checkpoint])if(old&&Array.isArray(old.history)){const k=keyFor(old.level,old.date);if(!progress[k])progress[k]=old}
const legacyLevels=new Set(Array.isArray(saved.legacyLevels)?saved.legacyLevels:!saved.schema?[...done,...Object.values(progress).map(p=>p?.level),level].filter(i=>Number.isInteger(i)&&i>=68&&i<TOTAL):[]);
function getCheckpoint(l,d=localDay()){return progress[keyFor(l,d)]||null}
const rooms=['Pantry','Nursery','Mushroom garden','Queen’s hall'],ranks=saved.ranks||[0,0,0,0],fees=[5,25,60];
const seasons=['Snowdrop','Apple blossom','Firefly','Maple glow'];
function festival(){
 const d=new Date(),m=d.getMonth(),q=Math.floor(((m+1)%12)/3),key='season-'+(d.getFullYear()+(m===11?1:0))+'-'+q;
 return {q,key,ids:[0,1,2,3,4].map(j=>250+25*((q*3+j*2)%10)),clears:weekly[key]||[]}
}
function nest(){
 const {q,ids,clears}=festival(),rank=ranks.reduce((a,b)=>a+b,0);
 show('<div class="menu-title"><h2>My colony</h2><button class="iconbtn" id="leave" aria-label="Close">×</button></div><p class="balance">● '+wallet+' coins · '+rank+'/12 upgrades</p><div class="earth">'+rooms.map((name,i)=>'<div class="den '+(ranks[i]?'lit':'')+'"><span>'+(['🍓','🥚','🍄','👑'][i]).repeat(ranks[i])+'</span><small>'+name+'</small>'+Array.from({length:ranks[i]},(_,j)=>'<i aria-hidden="true" class="worker" style="--delay:-'+(j*2+i)+'s;--pace:'+(5+i)+'s">🐜<b>'+['🍒','🥚','🌱','⭐'][i]+'</b></i>').join('')+'</div>').join('')+'<div class="scouts">'+('🐜　🐜　🐜')+'</div></div><p>Max out all four rooms to earn the Royal ant. Each upgrade brings another worker.</p><div id="builds"></div><section class="chapter"><h3>'+seasons[q]+' festival · '+clears.length+'/5</h3><p>Clear these five puzzles this season for 30 coins and the '+seasons[q]+' plate. Through '+['February','May','August','November'][q]+'.</p><div id="party"></div></section><button class="primary" id="store">Visit shop</button>');
 $('leave').onclick=close;$('store').onclick=rewards;
 rooms.forEach((name,i)=>{
 const row=document.createElement('div'),b=document.createElement('button'),cost=fees[ranks[i]];
 row.className='settingrow';row.textContent=name+' · '+ranks[i]+'/3';b.disabled=!cost||wallet<cost;b.textContent=cost?(ranks[i]?'Upgrade':'Build')+' · '+cost:'Max';
 b.onclick=()=>{if(wallet<cost||!confirm('Spend '+cost+' coins on '+name+'?'))return;wallet-=cost;ranks[i]++;if(rank===11)owned.add('royal');save();nest();$('modalbody').querySelectorAll('.den')[i].classList.add('pop-in');tone(820);buzz()};row.append(b);$('builds').append(row)
 });
 for(const i of ids){const b=document.createElement('button');b.textContent=(i+1)+(clears.includes(i)?' ✓':'');b.onclick=()=>{close();const cp=getCheckpoint(i);start(i,cp?.finished?null:cp)};$('party').append(b)}
}
let goals=saved.goals||{};todayGoals();
function todayGoals(){
 if(goals.day!==localDay())goals={day:localDay(),wins:0,daily:false,combo:false};
 return goals
}
function missionPanel(){
 const m=todayGoals();
 return '<section class="chapter"><h3>Daily missions</h3><p>Coins arrive automatically. Resets at midnight.</p>'+
 [[m.wins>=3,'Finish 3 puzzles · '+Math.min(3,m.wins)+'/3',6],[m.daily,'Clear the daily puzzle',5],[m.combo,'Finish with a best combo of 5+',5]].map(([yes,label,n])=>'<p>'+(yes?'✓ ':'○ ')+label+' · +'+n+'</p>').join('')+'</section>'
}
function boosts(){
 const opts=[['shuffle','Shuffle','Deal the remaining ants into new stacks. Locked stacks stay put.',state.shuffled||state.lanes.filter((_,i)=>!blocked(state,i)).flat().length<2],
 ['extra','Extra space','Add a serving tray slot.',state.extra],
 ['rain','Rainbow ant','Your next pick eats any exposed color.',state.wildId!=null||state.armed]];
 show('<div class="menu-title"><h2>Power-ups</h2><button class="iconbtn" id="leaveBoost" aria-label="Close">×</button></div><p>Free once per puzzle. Undo reverses a power-up. Using one costs the perfect medal. Clear three picks in a row without leaving the selected ants waiting for a combo bonus on completion.</p>'+opts.map(([id,name,desc,used])=>'<section class="chapter"><button class="primary" id="'+id+'" '+(used?'disabled':'')+'>'+name+(used?' · '+(id==='rain'&&state.armed?'Ready':'Unavailable'):'')+'</button><p>'+desc+'</p></section>').join('')+missionPanel());
 $('leaveBoost').onclick=close;
 for(const [id,name,desc,used] of opts)$(id).onclick=()=>{
  if(used||busy||finished)return;
  history.push(copy(state));
  if(id==='shuffle'){
   const piles=state.lanes.filter((_,i)=>!blocked(state,i)),pool=piles.flat().sort((a,b)=>a.id-b.id);
   const first=piles.findIndex(l=>l[0]===pool[0]);piles.forEach(l=>l.length=0);
   pool.forEach((t,i)=>piles[(first+1+i)%piles.length].push(t));state.shuffled=true
  }else if(id==='extra'){state.capacity++;state.extra=true}
  else state.armed=true;
  stats.assisted=true;close();persist();render();$('message').textContent=id==='rain'?'Rainbow ready! Pick any ant.':name+' applied.'
 }
}
$('boosts').onclick=boosts;

function nestLink(){
 const b=document.createElement('button');b.className='secondary';b.textContent='My colony · '+seasons[festival().q]+' festival';b.onclick=nest;modal.querySelector('.menu-title').after(b);b.insertAdjacentHTML('afterend',missionPanel())
}

const shopItems=[['royal','Royal','ant',-1],...seasons.map((n,i)=>['fest'+i,n,'plate',-1]),['bee','Honey stripes','ant',25],['ruby','Ruby spots','ant',40],['sky','Blue porcelain','plate',25],['rose','Rose glass','plate',40],['lake','Moonlit lake','background',30],['peach','Sunset','background',45],['star','Starlight','ant',-1]];
let wallet=Number.isSafeInteger(saved.wallet)?saved.wallet:done.size*5,owned=new Set(saved.owned||[]),autoFinish=!!saved.autoFinish,weekly=saved.weekly||{},looks={ant:'classic',plate:'classic',background:'classic',...saved.looks};
function monday(){let n=dayIndex(localDay());return dayKey(n-(n+3)%7)}
function weekTargets(){const n=Math.floor(dayIndex(monday())/7);return [0,1,2].map(j=>152+14*((n+j*2)%7))}
function styleGame(){for(const group of ['ant','plate','background'])document.body.dataset[group]=looks[group]}
function rewards(){
 const key=monday(),targets=weekTargets(),cleared=weekly[key]||[];
 show('<div class="menu-title"><h2>Picnic shop</h2><button class="iconbtn" id="exitShop" aria-label="Close shop">×</button></div><p class="balance">● '+wallet+' coins</p><p>Earn 5 coins for each new numbered puzzle and 3 for a new daily.</p><section class="chapter"><h3>Weekly picnic · '+cleared.length+'/3</h3><p>Clear these three levels this week for 20 coins and the Starlight ant. Resets Monday.</p><div class="endless-options" id="week"></div></section><div id="shelf"></div>');
 $('exitShop').onclick=close;nestLink();
 for(const i of targets){let b=document.createElement('button');b.textContent=(i+1)+(cleared.includes(i)?' ✓':'');b.onclick=()=>{close();const cp=getCheckpoint(i);start(i,cp?.finished?null:cp)};$('week').append(b)}
 for(const group of ['ant','plate','background']){
 const title=document.createElement('h3');title.textContent={ant:'Ant accents',plate:'Plates',background:'Backgrounds'}[group];$('shelf').append(title);
 for(const [id,name,type,cost] of [['classic','Original',group,0],...shopItems]){
 if(group!==type)continue;const row=document.createElement('div'),b=document.createElement('button'),label=document.createElement('span');row.className='settingrow';label.textContent=name;
 const has=id==='classic'||owned.has(id);b.textContent=looks[group]===id?'Equipped':has?'Equip':cost<0?(id==='royal'?'Colony':id==='star'?'Weekly prize':'Festival'):cost+' coins';b.disabled=looks[group]===id||!has&&(cost<0||wallet<cost);
 b.onclick=()=>{if(!has){if(!confirm('Spend '+cost+' coins on '+name+'?'))return;wallet-=cost;owned.add(id)}looks[group]=id;styleGame();save();const y=modal.scrollTop;rewards();modal.scrollTop=y};row.append(label,b);$('shelf').append(row)
 }}
}
$('shop').onclick=rewards;styleGame();
function checkBackup(x){
 if(x?.goals&&(!Number.isSafeInteger(x.goals.wins)||x.goals.wins<0||typeof x.goals.day!=='string'))throw Error();
 if(!x||![22,30,31].includes(x.schema)||(x.ranks!==undefined&&(!Array.isArray(x.ranks)||x.ranks.length!==4||x.ranks.some(n=>!Number.isInteger(n)||n<0||n>3)))||!Number.isInteger(x.level)||x.level< -2||x.level>=TOTAL||!Array.isArray(x.done)||x.done.some(i=>!Number.isInteger(i)||i<0||i>=TOTAL)||!Array.isArray(x.legacyLevels)||!Array.isArray(x.owned)||!Number.isSafeInteger(x.wallet)||!x.progress||!x.records||!x.dailyRecords||!x.weekly||!/^(climb:[0-9]+:[1-9][0-9]{0,8}|(easy|medium|hard):[0-9]+(:v21)?)$/.test(x.endlessSpec))throw Error();
 for(const [k,cp] of Object.entries(x.progress)){
 const l=cp.level;if(!Number.isInteger(l)||l< -2||l>=TOTAL||keyFor(l,cp.date)!==k||!Array.isArray(cp.history))throw Error();
 if(l===-2&&cp.date!==x.endlessSpec||l===-1&&!/^\d{4}-\d\d-\d\d$/.test(cp.date))throw Error();
 const b=l===-2?buildEndless(cp.date):l===-1?buildDaily(cp.date):l>=152&&cp.state.layer===1?challenge(l,1):build(l,x.legacyLevels.includes(l),cp.edition!==31);
 if(![cp.state,...cp.history].every(st=>validSnapshot(b,st)))throw Error()
 }
 if(!x.looks||typeof x.looks!=='object'||!Array.isArray(x.owned)||!Object.values(x.records).every(v=>v&&typeof v==='object')||!Object.values(x.dailyRecords).every(v=>v&&typeof v==='object'))throw Error();for(const v of Object.values(x.weekly))if(!Array.isArray(v))throw Error();
}
function backupControls(){
 $('auto').onclick=()=>{autoFinish=!autoFinish;$('auto').textContent=autoFinish?'On':'Off';save()};
 $('backup').onclick=()=>{save();if(storageWarning)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([localStorage.getItem('picnic-v1')],{type:'application/json'}));a.download='Pixel-Picnic-'+localDay()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)};
 $('restore').onclick=()=>$('fileIn').click();
 $('fileIn').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>6000000)throw Error();const raw=await f.text();if(/[<>&]|\\u00(3c|3e|26)/i.test(raw))throw Error();const x=JSON.parse(raw);checkBackup(x);if(confirm('Replace this device’s progress with the backup containing '+x.done.length+' completed levels?')){localStorage.setItem('picnic-v1',JSON.stringify(x));location.reload()}}catch{$('backupMsg').textContent='Could not restore this backup. Your current save is unchanged.'}}
}

function save(){
 const data={schema:31,goals,ranks,wallet,owned:[...owned],looks,weekly,autoFinish,legacyLevels:[...legacyLevels],level,unlocked,bigUnlocked,chefUnlocked,done:[...done],sound,speed,haptics,skin,endlessSpec,endlessWins,progress,records,dailyRecords};
 try{localStorage.setItem('picnic-v1',JSON.stringify(data));storageWarning=false}
 catch(e){storageWarning=true;$('message').textContent='Device storage is full. This move may not survive reopening.'}
}
function persist(snapshot=state,pending=false){
 checkpoint={edition:info.edition||30,level,date:level<0?date:null,state:copy(snapshot),history:copy(history),finished:pending?false:finished,pending,stats:{...stats}};
 const k=keyFor(level,date);delete progress[k];
 // Retain unfinished puzzles even when playing a different level. Completed ones can be replayed from scratch.
 if(history.length||finished||stats.hints||stats.moves||stats.undos)progress[k]=checkpoint;
 // Drop past-day unfinished dailies; completed daily records remain.
 for(const key of Object.keys(progress))if((key.startsWith('daily:')&&key!==keyFor(-1,localDay())&&key!==k)||(key.startsWith('endless:')&&key!==keyFor(-2,endlessSpec)))delete progress[key]
 // Retain last 10 unfinished puzzles, and the current finished puzzle for the result screen.
 for(const key of Object.keys(progress))if(key!==k&&progress[key].finished&&!progress[key].state?.board?.some(Boolean))delete progress[key]
 while(Object.keys(progress).length>10)delete progress[Object.keys(progress)[0]];
 save()
}
const directSwitch=typeof navigator.vibrate!=='function'&&'switch' in document.createElement('input');
function tapFeedback(){if(!directSwitch)buzz()}
// Keep each switch mounted through the native touch and its later change event.
function updatePick(lane,button,i){
 let face=lane.firstElementChild;
 if(!directSwitch||!haptics){
  if(face)face.replaceWith(button);else lane.append(button);
  return
 }
 if(!face?.classList.contains('direct-pick')){
  face=document.createElement('label');
  const control=document.createElement('input');
  control.type='checkbox';control.setAttribute('switch','');
  face.append(control);lane.replaceChildren(face);
  const pick=()=>{
   if(control.getAttribute('aria-disabled')==='true')return;
   if(busy)queuePick(i);else play(i)
  };
  let pressed=false;
  face.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return;
   pressed=true;pick()
  };
  face.onpointercancel=()=>{pressed=false};
  control.onkeydown=()=>{pressed=false};
  control.onchange=()=>{if(!pressed)pick();pressed=false}
 }
 const control=face.lastElementChild;
 const off=button.disabled||button.classList.contains('empty');
 control.setAttribute('aria-disabled',String(off));control.tabIndex=off?-1:0;
 control.setAttribute('aria-label',button.getAttribute('aria-label')||'Empty stack');
 face.className=button.className+' direct-pick';face.style.cssText=button.style.cssText;
 if(button.dataset.queue)face.dataset.queue=button.dataset.queue;else delete face.dataset.queue;
 while(face.firstChild!==control)face.firstChild.remove();
 face.prepend(...button.childNodes)
}
function setupTap(){
 if(directSwitch){
  const label=document.createElement('label');
  label.innerHTML='Test <input type="checkbox" switch id="testTap" aria-label="Test haptics">';
  $('testTap').replaceWith(label)
 }else $('testTap').onclick=tapFeedback;
 $('testTap').disabled=!haptics;
 $('haptic').onclick=()=>{haptics=!haptics;save();$('haptic').textContent=haptics?'On':'Off';$('testTap').disabled=!haptics;tapFeedback();render()}
}
let lastBuzz=0;function buzz(){if(haptics&&navigator.vibrate&&Date.now()-lastBuzz>180){lastBuzz=Date.now();try{navigator.vibrate(8)}catch{}}}
function tone(freq=440){if(!sound)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='triangle';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*.72,t+.075);g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.085)}catch{}}
const copy=o=>JSON.parse(JSON.stringify(o));
function start(l,resume=null,day=localDay()){run++;queued=[];level=l;date=day;info=l>=152&&resume?.state?.layer===1?challenge(l,1):l===-2?buildEndless(date):l===-1?buildDaily(date):build(l,legacyLevels.has(l),!!resume&&resume.edition!==31);if(l===-2)endlessSpec=day;hideCritter();let restored=resume&&resume.level===l&&(l>=0||resume.date===date)&&validSnapshot(info,resume.state);state=restored?copy(resume.state):freshState(info);history=restored&&Array.isArray(resume.history)?resume.history.filter(h=>validSnapshot(info,h)):[];stats=restored&&resume.stats?{...resume.stats}:{moves:history.length,hints:0,undos:0,tracked:!restored||history.length===0};busy=false;finished=false;$('board').style.setProperty('--grid',Math.sqrt(info.board.length));$('board').classList.toggle('large',info.boss||l>=48||l<0);$('board').replaceChildren(...info.board.map(c=>{let el=document.createElement('div');el.className='pixel'+(c?'':' empty');if(c)el.style.setProperty('--c',colors[c][1]);return el}));$('level').textContent=info.boss?'★ '+(l+1):l===-2?'Endless':l===-1?'Daily':String(l+1).padStart(2,'0');$('dish').textContent=info.name;$('difficulty').textContent=info.boss?'Boss feast · '+info.size+'×'+info.size:l===-2?info.step?'Climb · '+info.step:'Endless · '+date.split(':')[0]:l===-1?'Daily · '+date.slice(5):l>=68?info.world+' · '+info.size+'×'+info.size:l>=60?'Chef’s Table · '+info.size+'×'+info.size:l<3?'First bites':l<12?'Casual picnic':l<24?'Brain food':l<36?'Master chef':l<48?'Picnic expert':l<54?'Big Picnic · '+info.size+'×'+info.size:'Big Picnic · Hidden stacks';$('message').textContent=restored&&history.length?'Welcome back! Your puzzle is saved.':(info.locks&&Object.keys(info.locks).length)?'Eat the exposed key pixel to release the locked bites.':(info.solution.some(t=>t.next))?'Two-color ants eat their first color, then the second.':'Pick an ant. Match colors from the outside in.';if(info.garden)$('message').textContent=[Object.values(info.ice).includes('honey')?'Honey takes two bites.':'',Object.values(info.ice).includes('shell')?'Cocoa cracks shells.':'',info.hidden?'Hidden colors show at the edge.':'',info.key>=0?'Eat the key.':''].filter(Boolean).join(' ')||'Clear the remaining bites.';else if(info.challenge)$('message').textContent=[info.layer?'Layer 2 of 2':info.second?'Layer 1 of 2':'',info.key>=0?'Eat the gold key to open the last stack.':'',Object.keys(info.ice).length?'Ice takes two bites.':'',info.solution.some(t=>t.color==='W')?'Rainbow eats any color.':''].filter(Boolean).join(' · ');settle(0,true,!!(restored&&resume.pending));persist();render()}
function tokenText(t){return colors[t.color][0]+(t.next?' → '+colors[t.next.color][0]:'')}
function tokenStyle(el,t){if(t.color==='W')el.classList.add('rainbow');el.style.setProperty('--c',colors[t.color][1]);if(t.next){el.classList.add('dual');el.style.setProperty('--next',colors[t.next.color][1])}}
function card(t,active,lane){if(!t){let e=document.createElement('div');e.className=active?'basket empty':'preview empty';e.textContent='—';return e}let el=document.createElement(active?'button':'div');el.className=active?'basket':'preview';tokenStyle(el,t);if(active){el.innerHTML='<span class="basket-top">'+critterHTML()+'<b>'+t.n+(t.next?'<small class="second-count">+'+t.next.n+'</small>':'')+'</b></span><small>'+tokenText(t)+'</small>';el.setAttribute('aria-label',tokenText(t)+' ant, '+t.n+' pixels'+(t.next?', then '+t.next.n+' pixels':''));const pending=queued.filter(j=>j===lane).length;if(blocked(state,lane)){el.innerHTML='🔒<small>Key</small>';el.setAttribute('aria-label','Locked stack');el.disabled=true;return el}el.disabled=finished||(!busy&&state.tray.length>=state.capacity)||(busy&&(queued.length>=3||pending>=state.lanes[lane].length));if(pending){el.classList.add('queued');el.dataset.queue=pending+' queued'}const pick=()=>busy?queuePick(lane):play(lane);el.onclick=pick}else el.textContent=tokenText(t)+' · '+t.n+(t.next?'+'+t.next.n:'');return el}
function mysteryCard(){const el=document.createElement("div");el.className="preview covered";el.textContent="? · Mystery";return el}
function updateProgress(){let left=state.board.filter(Boolean).length+Object.keys(state.ice||{}).length+pendingVisuals.size+thawing.size,pct=Math.round(100*(1-left/info.total));$('progress').textContent=pct+'% cleared';$('remaining').textContent=left+' left';$('bar').style.width=pct+'%'}
function render(marching=false){updateProgress();$('slotcount').textContent=state.tray.length+' / '+state.capacity;$('slots').style.gridTemplateColumns='repeat('+state.capacity+', minmax(0,1fr))';$('slots').replaceChildren(...Array.from({length:state.capacity},(_,i)=>{let t=state.tray[i],el=document.createElement('div');el.className='slot'+(t?' filled':'');if(t){tokenStyle(el,t);el.innerHTML=critterHTML()+'<span>'+t.n+(t.next?'<small class="second-count">+'+t.next.n+'</small>':'')+'</span><span class="basketLabel">'+tokenText(t)+'</span>';el.setAttribute('aria-label',tokenText(t)+' '+t.n+' remaining'+(t.next?', then '+t.next.n:''))}else el.textContent='+';return el}));$('lanes').style.gridTemplateColumns='repeat('+state.lanes.length+', minmax(0,1fr))';const rack=$('lanes');while(rack.children.length>state.lanes.length)rack.lastChild.remove();state.lanes.forEach((all,i)=>{const ts=all.slice(queued.filter(j=>j===i).length);let l=rack.children[i];if(!l){l=document.createElement('div');l.className='lane';rack.append(l)}let third=info.covered&&ts[2]?document.createElement('div'):card(ts[2],false,i);if(info.covered&&ts[2]){third.className='preview covered';third.textContent='? · '+(ts.length-2)+' more'}while(l.children.length>1)l.lastChild.remove();updatePick(l,card(ts[0],true,i),i);l.append(info.mystery&&ts[1]?mysteryCard():card(ts[1],false,i),third)});$('boosts').disabled=busy||finished;$('boosts').textContent=state.armed?'🌈 Ready':'⚡ Boosts';$('slots').classList.toggle('five',state.capacity>4);$('shop').disabled=busy;$('undo').disabled=!history.length||busy;$('levels').disabled=busy;$('daily').disabled=busy;$('restart').disabled=busy;$('gallery').disabled=busy;$('settings').disabled=busy;$('help').disabled=busy;$('hint').disabled=busy||finished;$('speed').textContent=(speed+'×')+' Speed';const edge=info.hidden?new Set(accessible(state.board)):null;if(!marching||info.hidden||info.locks||info.key>=0)Array.from($('board').children).forEach((el,i)=>{el.classList.toggle('gone',!state.board[i]&&!!info.board[i]&&!pendingVisuals.has(i));el.classList.toggle('locked-bite',!!state.board[i]&&!!state.board[info.locks?.[i]]);if(info.garden){el.classList.toggle('secret',!!edge&&!!state.board[i]&&!edge.has(i));el.dataset.coat=(thawing.has(i)?info.ice[i]:state.ice[i])||''}el.classList.toggle('frozen',!info.garden&&(!!state.ice?.[i]||thawing.has(i)));el.classList.toggle('key-bite',!!state.board[i]&&(i===state.key||Object.values(info.locks||{}).includes(i)))});$('platter').dataset.skin=skin;document.querySelector('.app').dataset.skin=skin;$('cancelQueue').hidden=!queued.length;$('queueStatus').textContent=queued.length?queued.length+' queued':busy?'Marching…':''}
function antMarkup(){return '<span class="ant-body"><span class="ant-legs"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="ant-abdomen"></span><span class="ant-thorax"></span><span class="ant-head"></span><span class="ant-feelers"></span></span>'}
function critterHTML(){return '<span class="critter-icon mini-ant" aria-hidden="true">'+antMarkup()+'</span>'}
function hideCritter(){
 pendingVisuals.clear();thawing.clear();marchReservations.clear();biteRelease.clear();$('marchers')?.replaceChildren();$('crumbs')?.replaceChildren()
}
function biteCrumb(i,color){
 const cell=$('board').children[i],platter=$('platter'),p=platter.getBoundingClientRect(),r=cell.getBoundingClientRect();
 const crumb=document.createElement('span');crumb.className='crumb';crumb.style.cssText='--c:'+colors[color][1]+';left:'+(r.left+r.width/2-p.left-platter.clientLeft)+'px;top:'+(r.top+r.height/2-p.top-platter.clientTop)+'px';$('crumbs').append(crumb);setTimeout(()=>crumb.remove(),550)
}
// One clock for the whole column. Finish a walk only after painting its destination.
const surface=document.createElement('canvas');
surface.style.cssText='width:100%;height:100%;display:block;pointer-events:none';
surface.setAttribute('aria-hidden','true');
const ink=surface.getContext('2d');
function paintColumn(now){
 if(!ink||!surface.isConnected)return;
 const w=surface.clientWidth,h=surface.clientHeight,d=Math.min(2,devicePixelRatio||1);
 if(!w||!h)return;
 if(surface.width!==Math.round(w*d)||surface.height!==Math.round(h*d)){
  surface.width=Math.round(w*d);surface.height=Math.round(h*d)
 }
 ink.setTransform(d,0,0,d,0,0);ink.clearRect(0,0,w,h);
 for(const job of activeMarches){
  const a=job.ant;
  if(a.x==null||job.token!==run)continue;
  const c=ink,s=a.size/22,walk=a.quiet?0:Math.sin(now*.03+a.id)*1.6,body=colors[a.color][1];
  c.save();c.globalAlpha=a.alpha;c.translate(a.x*w,a.y*h);c.rotate(a.angle);c.scale(s,s);
  c.lineCap='round';c.lineWidth=1.4;c.strokeStyle='#34251c';
  for(const side of [-1,1]){
   for(let j=-1;j<=1;j++){
    const shift=side*walk*(j===0?-1:1);
    c.beginPath();c.moveTo(j*2,0);c.lineTo(j*4+shift,side*5);c.lineTo(j*6+shift,side*7);c.stroke()
   }
   c.beginPath();c.moveTo(7,side);c.lineTo(10,side*4);c.lineTo(12,side*5);c.stroke()
  }
  function oval(x,y,rx,ry,fill,edge='#302016'){
   c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.stroke()}
  }
  const wild=a.color==='W',accent=looks.ant;
  if(skin==='glow'||accent==='star'){c.shadowColor='#ffe47a';c.shadowBlur=5}
  oval(-6,0,5,4.2,wild?'#ff638f':body,accent==='royal'?'#ffd44b':'#302016');
  c.shadowBlur=0;
  if(skin==='striped'||accent==='bee')for(const x of [-8,-5])oval(x,0,.8,3.4,accent==='bee'?'#ffe276':'#513825',null);
  if(skin==='spotted'||accent==='ruby')for(const y of [-1.7,1.7])oval(-6,y,1.2,1.2,accent==='ruby'?'#fe2242':'white',null);
  oval(1,0,3.1,3.2,wild?'#ffd457':body,skin==='gold'?'#ffce36':'#302016');
  const head=7+(a.chew&&!a.quiet?walk*.6:0);
  oval(head,0,3.7,3.6,wild?'#36bdda':body);
  for(const y of [-1.55,1.55])oval(head+1,y,1,1,'#23160e',null);
  oval(-7,-2,1.8,.65,'#ffffffaa',null);c.restore()
 }
}

const activeMarches=new Set();
let marchFrame=0;
function tickMarch(now){
 marchFrame=0;
 for(const job of activeMarches){
  if(job.token!==run||!job.ant.isConnected){activeMarches.delete(job);job.resolve();continue}
  const dt=Math.max(0,Math.min(64,now-job.time));
  job.elapsed+=dt;job.time=now;
  const fraction=Math.min(1,job.elapsed/job.duration);
  job.paint(fraction);job.last=fraction===1
 }
 paintColumn(now);
 for(const job of activeMarches)if(job.last){activeMarches.delete(job);job.resolve()}
 if(activeMarches.size)marchFrame=requestAnimationFrame(tickMarch)
}
function marchTween(ant,token,duration,paint){
 paint(0);
 return new Promise(resolve=>{
  activeMarches.add({ant,token,duration,paint,resolve,time:performance.now(),elapsed:0});
  if(!marchFrame)marchFrame=requestAnimationFrame(tickMarch)
 })
}

async function animateBite(i,color,token,thaw=false){
 if(thaw)thawing.add(i);
 const cell=$('board').children[i];if(!thaw)pendingVisuals.add(i);
 const path=antPath(state.board,i),n=Math.sqrt(state.board.length),rate=finishing?4:speed,step=Math.max(22,Math.max(58,390/Math.max(1,path.length-1))/rate),planned=reserveMarch(path,performance.now(),step,marchReservations,biteRelease,n);
 biteRelease.set(i,planned.arrival);
 const delay=Math.max(0,planned.start-performance.now());if(delay)await new Promise(r=>setTimeout(r,delay));
 if(token!==run)return;
 const platter=$('platter'),pr=platter.getBoundingClientRect(),b=$('board'),rect=b.getBoundingClientRect(),style=getComputedStyle(b);
 const pad=parseFloat(style.paddingLeft)||0,gap=parseFloat(style.columnGap)||0;
 const dx=(rect.width-2*pad+gap)/n,dy=(rect.height-2*pad+gap)/n;
 const x0=rect.left-pr.left-platter.clientLeft+pad+(dx-gap)/2,y0=rect.top-pr.top-platter.clientTop+pad+(dy-gap)/2,sz=Math.max(18,Math.min(25,dx*1.55));
 const ant=ink?{id:i,color,size:sz,alpha:1,quiet:matchMedia('(prefers-reduced-motion: reduce)').matches,get isConnected(){return surface.isConnected}}:document.createElement('div');
 if(ink){if(!surface.isConnected)$('marchers').append(surface)}
 else{
ant.className=color==='W'?'march-ant wild':'march-ant';ant.style.setProperty('--c',colors[color][1]);ant.style.setProperty('--leg-time',Math.max(100,320/rate)+'ms');ant.style.setProperty('--leg-delay',-Math.max(100,320/rate)/2+'ms');ant.style.setProperty('--chomp-time',Math.max(80,240/rate)+'ms');ant.style.width=sz+'px';ant.style.height=sz*.58+'px';ant.innerHTML=antMarkup();$('marchers').append(ant);
 }
 const right=platter.clientWidth-sz/2,bottom=platter.clientHeight-sz/2;
 const points=path.map(([x,y])=>[Math.max(sz/2,Math.min(right,x0+x*dx)),Math.max(sz/2,Math.min(bottom,y0+y*dy))]);
 const angles=points.map(([x,y],j)=>{
  const a=points[Math.min(points.length-1,j+1)],z=points[Math.max(0,j-1)];
  return Math.atan2(a[1]-z[1],a[0]-z[0])
 });
 await marchTween(ant,token,Math.max(150,step*(path.length-1)),fraction=>{
  const pos=fraction*(points.length-1),j=Math.floor(pos),k=Math.min(j+1,points.length-1),t=pos-j;
  const x=points[j][0]+(points[k][0]-points[j][0])*t,y=points[j][1]+(points[k][1]-points[j][1])*t;
  const delta=angles[k]-angles[j],angle=angles[j]+Math.atan2(Math.sin(delta),Math.cos(delta))*t;
  if(ink){ant.x=x/(right+sz/2);ant.y=y/(bottom+sz/2);ant.angle=angle}
  else ant.style.transform='translate('+(x-sz/2)+'px,'+(y-sz*.29)+'px) rotate('+angle+'rad)'
 });
 if(token!==run||!ant.isConnected)return;
 (thaw?thawing:pendingVisuals).delete(i);cell.classList.remove('frozen');cell.dataset.coat='';if(!thaw)cell.classList.add('gone');updateProgress();if(i%3===0)tone(360+i%19*13);buzz();if(!ant.quiet)biteCrumb(i,color);if(ink)ant.chew=true;else ant.classList.add('chewing');
 await marchTween(ant,token,Math.max(120,525/rate),t=>{if(ink)ant.alpha=Math.min(1,(1-t)/.45);else ant.style.opacity=Math.min(1,(1-t)/.45)});
 if(!ink)ant.remove()
}
$('cancelQueue').onclick=()=>{queued.pop();render()};
let wakeMarch=null;
function queuePick(lane){
 if(!busy||finished||queued.length>=3||queued.filter(x=>x===lane).length>=state.lanes[lane].length)return;
 queued.push(lane);tapFeedback();render();wakeMarch?.()
}
async function play(lane){
 if(busy||finished||blocked(state,lane)||!state.lanes[lane]?.length||state.tray.length>=state.capacity)return;
 tapFeedback();busy=true;
 const token=++run,marches=new Set();
 marchReservations.clear();biteRelease.clear();
 let n=0;
 // Keep paths and spacing across groups, but checkpoint each pick for undo.
 for(;;){
  const prev=copy(state);
  if(!choose(state,lane))break;
  history.push(prev);stats.moves++;
  const selected=state.tray.at(-1).id,finalState=copy(state);while(one(finalState)>=0){}
  state.combo=finalState.combo=finalState.tray.some(t=>t.id===selected)?0:(state.combo||0)+1;
  state.bestCombo=finalState.bestCombo=Math.max(state.combo,state.bestCombo||0);
  finishing=autoFinish&&!finalState.board.some(Boolean);
  persist(finalState,true);render();$('message').textContent=state.combo>=3?'✦ '+state.combo+' pick combo!':'Ants on the march…';
  const original=state.board.slice();
  for(;;){
   if(token!==run)return;
   const bite={},i=one(state,bite);if(i<0)break;n++;
   const task=animateBite(i,bite.wild?'W':original[i],token,!!state.board[i]);
   marches.add(task);task.then(()=>marches.delete(task))
   if(n%((level>=48||level===-1)?3:2)===1)render(true);
   await new Promise(r=>setTimeout(r,Math.max(30,Math.round(120/(finishing?4:speed)))))
  }
  if(!state.board.some(Boolean)||state.tray.length>=state.capacity)break;
  // A pick during the last walk can still join this march.
  if(!queued.length&&marches.size){
   await Promise.race([Promise.all(marches),new Promise(resolve=>{wakeMarch=resolve})]);
   wakeMarch=null;if(token!==run)return
  }
  if(!queued.length)break;
  lane=queued.shift()
 }
 await Promise.all(marches);if(token!==run)return;
 queued=[];busy=false;hideCritter();settle(n);persist();render()
}
function settle(n,resuming=false,recovered=false){
 if(!state.board.some(Boolean)){
  if(info.second){const oldStats={...stats},nextLayer=freshState(challenge(level,1));
  for(const k of ['combo','bestCombo','extra','armed','shuffled'])if(state[k])nextLayer[k]=state[k];
  if(state.extra)nextLayer.capacity++;if(state.wildId!=null)nextLayer.wildId=-1;
  start(level,{level,state:nextLayer,history:[],stats:oldStats});$('message').textContent='Second helping! Clear this picture to finish.';return}
  finished=true;
  let earned=level>=0&&!done.has(level)?5:level===-1&&!dailyRecords[date]?3:0,prize=false;
  if((!resuming||recovered)&&weekTargets().includes(level)){const list=weekly[monday()]??=[];if(!list.includes(level)){list.push(level);if(list.length===3){earned+=20;prize=!owned.has('star');owned.add('star')}}}
  let special='';
  if(!resuming||recovered){
   const m=todayGoals(),best=state.bestCombo||0;
   let bonus=0;
   if(++m.wins===3)bonus+=6;
   if(level===-1&&!m.daily){m.daily=true;bonus+=5}
   if(best>=5&&!m.combo){m.combo=true;bonus+=5}
   if(bonus)special+=' · Missions +'+bonus;
   if(best>=3){const coins=Math.min(5,Math.floor(best/3));bonus+=coins;special+=' · Best combo '+best+' (+'+coins+')'}
   if(info.boss&&!(weekly.bosses||[]).includes(level)){(weekly.bosses??=[]).push(level);bonus+=10;special+=' · Boss +10'}
   earned+=bonus;
   const f=festival();
   if(f.ids.includes(level)&&!f.clears.includes(level)){
    weekly[f.key]=[...f.clears,level];
    if(f.clears.length===4){earned+=30;owned.add('fest'+f.q);special+=' · '+seasons[f.q]+' plate unlocked!'}
    else special+=' · Festival '+(f.clears.length+1)+'/5'
   }
   if(level===-2&&date.startsWith('climb:'))earned+=2
  }
  wallet+=earned;
  const earnedBefore=new Set(achievementList(done,records,dailyRecords).filter(a=>a.count>=a.target).map(a=>a.id));
  if(level>=0){done.add(level);if(level<48)unlocked=Math.max(unlocked,Math.min(47,level+1));else if(level<60)bigUnlocked=Math.max(bigUnlocked,Math.min(59,level+1));else if(level<68)chefUnlocked=Math.max(chefUnlocked,Math.min(67,level+1))}
  const arr=level===-2?{}:level===-1?dailyRecords:records,key=level<0?date:String(level),old=arr[key],clean=!stats.assisted&&stats.tracked&&stats.hints===0&&stats.undos===0&&stats.moves>0;
  if(stats.tracked&&stats.moves>0&&(!resuming||!old))arr[key]={best:old?Math.min(old.best,stats.moves):stats.moves,clean:!!(clean||old?.clean)};else if(level===-1&&!old)arr[key]={best:stats.moves||history.length,clean:false};
  if(level===-2&&(!resuming||recovered))endlessWins++;if(!resuming){tone(740);setTimeout(()=>tone(980),100);buzz()}
  $('message').textContent='Picnic cleared!';
  $('daily').classList.toggle('completed',!!dailyRecords[localDay()]);
  const newAwards=achievementList(done,records,dailyRecords).filter(a=>a.count>=a.target&&!earnedBefore.has(a.id));
  let description=level===-2?'Endless picnic complete · '+endlessWins+' cleared':level===-1?'Daily puzzle complete · '+dailyStreak(dailyRecords,localDay())+' day streak':info.name+' is all gone. Nicely done.';
  description+=special;if(earned)description+=' · Total +'+earned+' coins';if(prize)description+=' · Starlight unlocked!';
  let badges='<div class="result-stats"><span><b>'+stats.moves+'</b> moves</span><span><b>'+stats.hints+'</b> hints</span><span><b>'+stats.undos+'</b> undos</span></div>'+(clean?'<p class="clean-medal">✦ Perfect picnic — no hints, boosts or undos!</p>':'')+(arr[key]?.best?'<p>Best: '+arr[key].best+' moves</p>':'');
  show('<div class="center"><div id="winArt" class="win-art"></div><h2>Picnic cleared!</h2><p>'+description+'</p>'+badges+(newAwards.length?'<div class="award-unlocked">Achievement unlocked: '+newAwards.map(a=>a.name).join(', ')+'</div>':'')+'</div><button class="primary" id="next">'+(level===-2?(info.step?'Climb to round '+(info.step+1):'New endless puzzle'):level===-1||level===TOTAL-1?'Choose another puzzle':'Next puzzle')+'</button><button class="secondary" id="again">Play again</button>');
  $('winArt').append(makeThumbnail(info.board,false));if(!resuming){$('winArt').classList.add('pop-in');const conf=document.createElement('div');conf.className='celebration burst';conf.setAttribute('aria-hidden','true');for(let i=0;i<32;i++){const el=document.createElement('i');el.style.cssText='--x:'+Math.cos(i*2.4)*105+'px;--y:'+Math.sin(i*2.4)*90+'px;--delay:'+i*18+'ms;--c:'+Object.values(colors)[i%11][1];conf.append(el)}$('winArt').append(conf)}
  $('next').onclick=()=>{close();if(level===-2)newEndless(date.split(':')[0],(info.step||0)+1);else if(level===-1||level===TOTAL-1)levels();else start(level+1,getCheckpoint(level+1))};
  $('again').onclick=()=>{close();start(level,null,date)}
 }
 else if(state.tray.length>=state.capacity||!state.lanes.some((l,i)=>l.length&&!blocked(state,i))){finished=true;$('message').textContent='Tray jammed — undo or restart.';show('<h2>Tray jammed!</h2><p>Your baskets can’t reach their colors yet. Undo your last pick or try a new order.</p><button class="primary" id="retryUndo">Undo last pick</button><button class="secondary" id="retry">Restart puzzle</button>');$('retry').onclick=()=>{close();start(level,null,date)};$('retryUndo').onclick=()=>{close();undo()}}
 else if(!resuming)$('message').textContent=state.combo>=3?'✦ '+state.combo+' pick combo · +'+Math.min(5,Math.floor(state.combo/3))+' coins on clear':n?'Nice! '+n+' pixels munched.':'That color is still blocked. Try another basket.'
}
function undo(){if(busy||!history.length)return;state=history.pop();stats.undos++;finished=false;$('message').textContent='Last pick undone.';persist();render()}
function show(html){modal.scrollTop=0;$('modalbody').innerHTML=html;if(!modal.open)modal.showModal()}
function close(){if(modal.open)modal.close()}
function makeThumbnail(board,locked=false){
 const n=Math.sqrt(board.length),canvas=document.createElement('canvas');canvas.width=n;canvas.height=n;
 canvas.className='art-thumb';canvas.setAttribute('aria-hidden','true');const ctx=canvas.getContext('2d');
 for(let i=0;i<board.length;i++)if(board[i]){ctx.fillStyle=locked?'#6b836f':colors[board[i]][1];ctx.fillRect(i%n,Math.floor(i/n),1,1)}
 return canvas
}
function gallery(tab='collection',filter='all'){
 const found=[...done].filter(i=>i>=0&&i<TOTAL).length;
 show('<div class="menu-title"><h2>My collection</h2><button class="iconbtn" id="closeGallery" aria-label="Close collection">×</button></div><div class="gallery-tabs"><button id="collectionTab" class="'+(tab==='collection'?'selected':'')+'">Artwork</button><button id="awardsTab" class="'+(tab==='awards'?'selected':'')+'">Awards</button></div><div id="galleryContent"></div>');
 $('closeGallery').onclick=close;$('collectionTab').onclick=()=>gallery('collection',filter);$('awardsTab').onclick=()=>gallery('awards',filter);
 const content=$('galleryContent');
 if(tab==='awards'){
  const awards=achievementList(done,records,dailyRecords),earned=awards.filter(a=>a.count>=a.target).length;
  content.innerHTML='<p>'+earned+' of '+awards.length+' achievements earned</p><div class="award-list">'+awards.map(a=>'<div class="award-card '+(a.count>=a.target?'earned':'')+'"><div class="award-icon">'+a.icon+'</div><div class="award-info"><strong>'+a.name+'</strong><small>'+a.goal+'</small><div class="award-track"><i style="width:'+Math.min(100,a.count/a.target*100)+'%"></i></div></div><span>'+Math.min(a.count,a.target)+'/'+a.target+'</span></div>').join('')+'</div>';return
 }
 content.innerHTML='<div class="collection-count"><strong>'+found+' / '+TOTAL+'</strong> pictures collected</div><div class="collection-track"><i style="width:'+found/TOTAL*100+'%"></i></div><label class="filter-label">Show <select id="galleryFilter"><option value="all">All artwork</option><option value="collected">Collected artwork</option><option value="classic">Classic Picnic</option><option value="big">Big Picnic</option><option value="chef">Chef’s Table</option>'+WORLDS.concat(trails.concat(gardens).map(n=>[n])).map((w,i)=>'<option value="world'+i+'">'+w[0]+'</option>').join('')+'</select></label><div class="art-gallery" id="artGallery"></div>';
 $('galleryFilter').value=filter;$('galleryFilter').onchange=()=>gallery('collection',$('galleryFilter').value);
 const list=Array.from({length:TOTAL},(_,i)=>i).filter(i=>filter==='all'||(filter==='collected'&&done.has(i))||(filter==='classic'&&i<48)||(filter==='big'&&i>=48&&i<60)||(filter==='chef'&&i>=60&&i<68)||(filter==='world'+(i>=250?14+Math.floor((i-250)/25):i>=152?7+Math.floor((i-152)/14):Math.floor((i-68)/12))&&i>=68));
 if(!list.length){$('artGallery').innerHTML='<p class="collection-empty">Clear a puzzle to collect its artwork.</p>';return}
 for(const i of list){
  const unlocked=done.has(i),a=artPreview(i,legacyLevels.has(i)),el=document.createElement(unlocked?'button':'div');el.className='art-card '+(unlocked?'collected':'locked');el.append(makeThumbnail(a.board,!unlocked));const label=document.createElement('span');label.textContent=unlocked?a.name:'Level '+(i+1);el.append(label);
  const note=document.createElement('small');note.textContent=unlocked?(records[i]?.clean?'✦ Perfect':records[i]?.best?'Best '+records[i].best+' moves':'Collected'):'Not collected';el.append(note);
  if(unlocked)el.onclick=()=>artDetail(i,filter);$('artGallery').append(el)
 }
}
function artDetail(i,filter){
 const a=artPreview(i,legacyLevels.has(i)),record=records[i];
 show('<div class="menu-title"><h2>'+a.name+'</h2><button id="backGallery" class="iconbtn" aria-label="Back to collection">×</button></div><div id="detailArt" class="detail-art"></div><div class="center"><p>Level '+(i+1)+' · '+(record?.clean?'Perfect Picnic ✦':'Collected')+'</p>'+(record?.best?'<p>Personal best: '+record.best+' moves</p>':'')+'</div><button id="replayArt" class="primary">Play again</button><button id="backToGallery" class="secondary">Back to collection</button>');
 $('detailArt').append(makeThumbnail(a.board));$('backGallery').onclick=$('backToGallery').onclick=()=>gallery('collection',filter);
 $('replayArt').onclick=()=>{close();start(i,getCheckpoint(i)?.state?.board?.some(Boolean)?getCheckpoint(i):null)}
}
$('gallery').onclick=()=>gallery();
function dailyStart(){close();const day=localDay();start(-1,getCheckpoint(-1,day),day)}
function newEndless(mode,step=1){const seed=(Date.now()^Math.floor(Math.random()*0xffffffff))>>>0;const spec=mode+':'+seed+':'+(mode==='climb'?step:'v21');close();start(-2,null,spec)}
const chapters=[
 ['Classic Picnic','Start here · 15×15',0,48,'Easy'],['Big Picnic','Two-color ants',48,60,'Medium'],['Chef’s Table','Big plates · 31×31',60,68,'Hard'],
 ...WORLDS.map((w,i)=>[w[0],w[1],68+i*12,80+i*12,['Easy','Easy','Medium','Medium','Hard','Hard','Expert'][i]]),
 ...trails.map((name,i)=>[name,['Break the ice','Rainbow ants','Unlock the last stack','Two pictures per puzzle','Ice and rainbows','Key and rainbow ants','Two layers, keys and ice'][i],152+i*14,166+i*14,i<3?'Medium':i<6?'Hard':'Expert']),
 ...gardens.map((n,i)=>[n,['Sticky honey','Cocoa shells','Hidden bites'][i]||'Honey, shells and hidden bites',250+i*25,275+i*25,i<3?'Medium':i<6?'Hard':'Expert'])
];
function isOpen(i){return i<48?i<=unlocked:i<60?i<=bigUnlocked:i<68?i<=chefUnlocked:newWorldOpen(i)}
function launchLevel(i){close();start(i,getCheckpoint(i))}
function nextInChapter(ch){for(let i=ch[2];i<ch[3];i++)if(isOpen(i)&&!done.has(i))return i;return ch[2]}
function worldDetail(idx){
 const ch=chapters[idx],n=Array.from({length:ch[3]-ch[2]},(_,i)=>ch[2]+i),count=n.filter(i=>done.has(i)).length;
 show('<div class="menu-title"><h2>'+ch[0]+'</h2><button class="iconbtn" id="backWorld" aria-label="Back to world map">×</button></div><p>'+ch[1]+' · '+count+'/'+n.length+' completed</p><div class="chapter-progress"><i style="width:'+100*count/n.length+'%"></i></div><button class="primary" id="playNextWorld">'+(count===n.length?'Replay world':'Continue level '+(nextInChapter(ch)+1))+'</button><div class="world-level-grid" id="worldGrid"></div><button id="backWorld2" class="secondary">All worlds</button>');
 $('backWorld').onclick=$('backWorld2').onclick=levels;$('playNextWorld').onclick=()=>launchLevel(nextInChapter(ch));
 for(const i of n){const b=document.createElement('button'),complete=done.has(i),open=isOpen(i);b.className='world-level'+(complete?' done':'')+(i===level?' current':'');b.disabled=!open;b.setAttribute('aria-label','Level '+(i+1)+(complete?', completed':!open?', locked':''));b.append(makeThumbnail(artPreview(i,legacyLevels.has(i)).board,!complete));const label=document.createElement('span');label.textContent=((i+1)%25===0?'★ ':'')+(i+1)+(records[i]?.clean?' ✦':complete?' ✓':getCheckpoint(i)?.history?.length?' ◷':!open?' 🔒':'');b.append(label);b.onclick=()=>launchLevel(i);$('worldGrid').append(b)}
}
function levels(){
 const today=localDay(),completed=!!dailyRecords[today],streak=dailyStreak(dailyRecords,today),active=chapters.findIndex(c=>level>=c[2]&&level<c[3]);
 show('<div class="menu-title"><h2>Picnic world map</h2><button class="iconbtn" id="closeMenu" aria-label="Close world map">×</button></div><div class="map-progress"><strong>'+done.size+' / '+TOTAL+'</strong> pictures collected<div class="chapter-progress"><i style="width:'+100*done.size/TOTAL+'%"></i></div></div>'+(active>=0?'<button id="resumeCurrent" class="primary">Return to level '+(level+1)+'</button>':'')+'<div class="daily-panel"><div><strong>Daily Picnic</strong><p>'+(completed?'Completed':'New challenge')+' · '+streak+' day streak</p></div><button class="primary" id="startDaily">'+(completed?'Replay':'Play')+'</button></div><section class="chapter endless-panel"><h3>Endless Picnic</h3><button class="primary" data-mode="climb">Start the climb</button><p>Earn 2 coins per round. Difficulty rises for 13 rounds, then stays at expert.</p><p>'+endlessWins+' cleared</p><div class="endless-options"><button data-mode="easy">Easy</button><button data-mode="medium">Medium</button><button data-mode="hard">Hard</button></div>'+(getCheckpoint(-2,endlessSpec)?.state?.board?.some(Boolean)?'<button class="secondary" id="resumeEndless">Resume unfinished puzzle</button>':'')+'</section><h3 class="map-heading">Worlds</h3><div class="world-map" id="worldMap"></div>');
 $('closeMenu').onclick=close;nestLink();if($('resumeCurrent'))$('resumeCurrent').onclick=close;
 $('startDaily').onclick=()=>{if(completed){close();start(-1,null,today)}else dailyStart()};modal.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>newEndless(b.dataset.mode));if($('resumeEndless'))$('resumeEndless').onclick=()=>{close();start(-2,getCheckpoint(-2,endlessSpec),endlessSpec)};
 chapters.forEach((ch,idx)=>{const count=Array.from({length:ch[3]-ch[2]},(_,i)=>i+ch[2]).filter(i=>done.has(i)).length,b=document.createElement('button');b.className='world-card'+(idx===active?' active':'');b.append(makeThumbnail(artPreview(ch[2],legacyLevels.has(ch[2])).board));const text=document.createElement('div');text.innerHTML='<strong>'+ch[0]+'</strong><small>'+ch[4]+' · '+count+'/'+(ch[3]-ch[2])+'</small><div class="chapter-progress"><i style="width:'+count/(ch[3]-ch[2])*100+'%"></i></div>';b.append(text);b.onclick=()=>worldDetail(idx);$('worldMap').append(b)})
}

$('daily').onclick=()=>{const today=localDay();if(dailyRecords[today]&&getCheckpoint(-1,today)?.finished){close();start(-1,null,today)}else dailyStart()};
$('undo').onclick=undo;$('levels').onclick=levels;$('restart').onclick=()=>{show('<h2>Restart this puzzle?</h2><p>Your current moves will be cleared.</p><button class="primary" id="yes">Restart</button><button class="secondary" id="no">Keep playing</button>');$('yes').onclick=()=>{close();start(level,null,date)};$('no').onclick=close};
$('speed').onclick=()=>{speed=speed===4?1:speed*2;save();render()};$('hint').onclick=()=>{stats.hints++;persist();const idx=hintMove(state);if(idx>=0){$('lanes').children[idx].querySelector('.basket')?.classList.add('hinted');$('message').textContent='Try the highlighted ant next.'}else $('message').textContent='Try undoing a pick to free your tray.'};
$('help').onclick=()=>{show('<h2>How to play</h2><p>Honey needs two matching bites. Cocoa ants crack chocolate shells to reveal the food underneath. Hidden bites reveal their colors along the edge. In challenge worlds, ice needs two matching bites. Rainbow ants can eat any exposed color. If a color runs out, its remaining ants can eat any color too. Eat the gold key to open the locked stack. Double Helpings and Final Feast have two pictures. Undo stays within the current picture.</p><p>Tap a colored ant at the front of any stack. Queue up to three more picks while the ants march. Its number is how many pixels it can munch.</p><p>Ants march out and eat matching pixels that can be reached from the outside. As layers disappear, new colors become available.</p><p>Blocked ants wait on the serving tray. Don’t fill every slot without freeing one! Clear every pixel to win.</p><p><strong>Big Picnic:</strong> striped ants eat their first color, then change to the second. In later levels, the third preview is concealed.</p><p><strong>Daily Picnic:</strong> a different locally dated puzzle each day. Complete it to build a streak. Mystery previews hide the next color until it reaches the front. Gold-outlined key bites release matching locked pixels. A perfect picnic means finishing without using hints or undo.</p><button id="got" class="primary">Let’s play</button>');$('got').onclick=close};
$('settings').onclick=()=>{show('<h2>Settings</h2><div class="settingrow"><span>Sound effects</span><button id="audio">'+(sound?'On':'Off')+'</button></div><div class="settingrow"><span>Animation speed</span><button id="rate">'+(speed+'×')+'</button></div><div class="settingrow"><span>Haptics</span><button id="testTap">Test tap</button><button id="haptic">'+(haptics?'On':'Off')+'</button></div><div class="settingrow"><label for="skin">Ant appearance</label><select id="skin">'+skins.map(([id,name,n])=>'<option value="'+id+'" '+(done.size<n?'disabled':'')+'>'+name+(done.size<n?' · '+n+' clears':'')+'</option>').join('')+'</select></div><div class="settingrow"><span>Speed up final move</span><button id="auto">'+(autoFinish?'On':'Off')+'</button></div><button class="secondary" id="backup">Download backup</button><button class="secondary" id="restore">Restore backup</button><input hidden type="file" accept=".json,application/json" id="fileIn"><small id="backupMsg"></small><p>Your selected move is saved before the ants begin their march. Finished levels and undo history remain on this device. Up to 10 recent unfinished puzzles are retained. Open in Safari and add to Home Screen to play like an app.</p><button class="secondary" id="checkUpdate">Check for updates</button><p id="updateResult" role="status"></p><button class="primary" id="closeSettings">Done</button><p style="font-size:12px;text-align:center">Version 3.1.2</p>');backupControls();$('audio').onclick=()=>{sound=!sound;save();$('audio').textContent=sound?'On':'Off';if(sound)tone()};setupTap();$('skin').value=skin;$('skin').onchange=()=>{skin=$('skin').value;save();render()};$('rate').onclick=()=>{speed=speed===4?1:speed*2;save();$('rate').textContent=speed+'×';render()};$('checkUpdate').onclick=async()=>{const el=$('updateResult');el.textContent='Checking…';try{const r=await fetch('./version.json?'+Date.now(),{cache:'no-store'});if(!r.ok)throw Error();const data=await r.json();if(data.version==='3.1.2'){el.textContent='You’re up to date.'}else{el.textContent='Update available. Reopening…';const reg=await navigator.serviceWorker?.getRegistration();if(reg)await reg.update();location.reload()}}catch{el.textContent='Unable to check while offline.'}};$('closeSettings').onclick=close};modal.addEventListener('click',e=>{if(e.target===modal)close()});$('daily').classList.toggle('completed',!!dailyRecords[localDay()]);const initialDate=level===-2?endlessSpec:localDay();start(level,getCheckpoint(level,initialDate),initialDate);
}
