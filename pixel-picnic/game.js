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
function build(level){if(level>=68)return makeRecipe(Math.floor((level-68)/12),(level-68)%12);if(level>=48)return buildBig(level);const variant=level<36?Math.floor(level/art.length):3,{board,name}=classicArt(level),random=rng(level*871+941);let temp=board.slice(),solution=[];while(temp.some(Boolean)){let choices=accessible(temp),cs=[...new Set(choices.map(i=>temp[i]))];let color=cs[Math.floor(random()*cs.length)];let target=Math.min(variant===0?18:variant===1?12:variant===2?9:8,3+Math.floor(random()*12));let n=0;while(n<target){let i=accessible(temp).find(i=>temp[i]===color);if(i===undefined)break;temp[i]=null;n++}solution.push({color,n})}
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
function makeRecipe(world,recipe,seed=0,sz=0){
 const art=recipeArt(world,recipe,seed,sz),{board}=art,r=randomRecipe(world,recipe,seed),temp=board.slice(),parts=[],locks={};
 // All locks depend on an initially accessible key pixel, so no circular lock is possible.
 if(world>=5){const open=accessible(temp),key=open[0],candidates=open.filter(i=>i!==key&&temp[i]!==temp[key]);for(const i of candidates.filter((_,j)=>j%5===0).slice(0,7))locks[i]=key}
 while(temp.some(Boolean)){
  const options=[...new Set(accessible(temp,locks).map(i=>temp[i]))];if(!options.length)throw Error('Recipe has no accessible color');
  const color=options[Math.floor(r()*options.length)],limit=8+world*2+Math.floor(r()*10);let n=0;
  while(n<limit){const i=accessible(temp,locks).find(i=>temp[i]===color);if(i===undefined)break;temp[i]=null;n++}
  parts.push({color,n})
 }
 const solution=[];for(let i=0;i<parts.length;i++){const t={...parts[i]};if(world>=2&&i+1<parts.length&&parts[i+1].color!==t.color&&(i+world)%4===0)t.next={...parts[++i]};solution.push(t)}
 const lanes=Array.from({length:world>=3?5:4},()=>[]);solution.forEach((t,i)=>lanes[i===0?0:Math.floor(r()*lanes.length)].push({...t,next:t.next?{...t.next}:undefined,id:i}));
 return {...art,locks,lanes,solution,slots:world>=4?2:3,total:board.filter(Boolean).length,covered:world>=3,mystery:world>=4}
}
function randomRecipe(w,k,s){return rng(Math.imul(w+1,91921)^Math.imul(k+1,8797)^Math.imul(s,9137))}
function buildEndless(spec){const [mode,seedStr]=spec.split(':'),seed=Number(seedStr)>>>0,r=rng(seed),w=mode==='easy'?Math.floor(r()*2):mode==='hard'?5+Math.floor(r()*2):2+Math.floor(r()*3),k=Math.floor(r()*12);return {...makeRecipe(w,k,seed,mode==='easy'?17:mode==='hard'?29:23),name:recipeArt(w,k,seed).name,endless:true}}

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
function artPreview(level){return level>=68?recipeArt(Math.floor((level-68)/12),(level-68)%12):level<48?classicArt(level):bigArt(level-48)}
function bestStreak(records){let best=0,run=0,last=-Infinity;for(const day of Object.keys(records).sort()){const d=dayIndex(day);if(!Number.isFinite(d))continue;run=d===last+1?run+1:1;last=d;best=Math.max(best,run)}return best}
function achievementList(done,records,dailyRecords,total=TOTAL){
 const n=done.size,cl=Object.values(records).filter(r=>r.clean).length,ds=bestStreak(dailyRecords),big=[...done].filter(i=>i>=48&&i<60).length,chef=[...done].filter(i=>i>=60&&i<68).length;
 return [
  {id:'first',icon:'✿',name:'First Picnic',goal:'Clear your first puzzle',count:n,target:1},
  {id:'ten',icon:'✦',name:'Picnic Regular',goal:'Collect 10 pictures',count:n,target:10},
  {id:'twentyfive',icon:'◆',name:'Art Collector',goal:'Collect 25 pictures',count:n,target:25},
  {id:'fifty',icon:'✹',name:'Grand Picnic',goal:'Collect 50 pictures',count:n,target:50},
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
function choose(state,lane){if(!state.lanes[lane]?.length||state.tray.length>=state.capacity)return false;state.tray.push(state.lanes[lane].shift());return true}
function one(state){let acc=accessible(state.board,state.locks);for(let j=0;j<state.tray.length;j++){let t=state.tray[j],i=acc.find(i=>state.board[i]===t.color);if(i!==undefined){state.board[i]=null;t.n--;if(t.n===0){if(t.next){t.color=t.next.color;t.n=t.next.n;delete t.next;t.phase=1}else state.tray.splice(j,1)}return i}}return -1}
const TOTAL=68+WORLDS.length*12;
function validSnapshot(info,st){
 if(!st||!Array.isArray(st.board)||st.board.length!==info.board.length||!Array.isArray(st.lanes)||st.lanes.length!==info.lanes.length||!Array.isArray(st.tray)||st.capacity!==info.slots||st.tray.length>st.capacity)return false;
 if(st.board.some((c,i)=>c!==null&&c!==info.board[i]))return false;
 if(JSON.stringify(st.locks||{})!==JSON.stringify(info.locks||{}))return false;
 const totals={},used=new Set();
 for(const c of st.board)if(c)totals[c]=(totals[c]||0)+1;
 const available={};
 for(const t of [...st.tray,...st.lanes.flat()]){
 const src=t&&info.solution[t.id],part=t?.phase===1?src?.next:src;
 if(!part||!Number.isInteger(t.n)||t.n<1||!colors[t.color]||used.has(t.id)||part.color!==t.color||t.n>part.n)return false;
 if(t.phase!==1&&src.next){if(!t.next||t.next.color!==src.next.color||t.next.n!==src.next.n)return false;available[t.next.color]=(available[t.next.color]||0)+t.next.n}else if(t.next)return false;
 used.add(t.id);available[t.color]=(available[t.color]||0)+t.n
 }
 return Object.keys(colors).every(c=>(totals[c]||0)===(available[c]||0))
}
function hintMove(st){
 const clone=o=>JSON.parse(JSON.stringify(o));
 const options=st.lanes.map((l,i)=>l.length?i:-1).filter(i=>i>=0).sort((a,b)=>st.lanes[a][0].id-st.lanes[b][0].id);
 const open=new Set(accessible(st.board,st.locks).map(i=>st.board[i]));
 for(const first of options){
  const v=clone(st);let lane=first;
  while(lane>=0&&choose(v,lane)){while(one(v)>=0){}if(!v.board.some(Boolean))return first;if(v.tray.length>=v.capacity)break;lane=v.lanes.map((l,i)=>l.length?i:-1).filter(i=>i>=0).sort((a,b)=>v.lanes[a][0].id-v.lanes[b][0].id)[0]??-1}
 }
 return options.find(i=>open.has(st.lanes[i][0].color))??options[0]??-1
}
if(typeof module!=='undefined')module.exports={build,choose,one,TOTAL,accessible,validSnapshot,hintMove,buildDaily,dailyStreak,dayKey,dayIndex,artPreview,achievementList,bestStreak,antPath,buildEndless,WORLDS};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);let saved={};try{saved=JSON.parse(localStorage.getItem('picnic-v1')||'{}')}catch{}let level=Math.min(TOTAL-1,Math.max(-2,saved.level??0)),unlocked=Math.min(47,Math.max(level>=0&&level<48?level:0,saved.unlocked||0)),bigUnlocked=Math.min(59,Math.max(48,level>=48&&level<60?level:48,saved.bigUnlocked||48)),chefUnlocked=Math.min(67,Math.max(60,level>=60&&level<68?level:60,saved.chefUnlocked||60)),done=new Set(saved.done||[]),sound=saved.sound!==false,speed=[1,2,4].includes(saved.speed)?saved.speed:(saved.fast?2:1),state,info,history=[],busy=false,finished=false,ctx,run=0;const modal=$('modal');let date=localDay(),stats={},records=saved.records||{},dailyRecords=saved.dailyRecords||{};
const pendingVisuals=new Set();
let queued=[],haptics=saved.haptics!==false,skin=saved.skin||"classic",endlessSpec=saved.endlessSpec||"easy:1",endlessWins=saved.endlessWins||0;
const newWorldOpen=i=>i>=68&&((i-68)%12===0||done.has(i)||done.has(i-1));
const skins=[["classic","Classic",0],["striped","Striped",5],["spotted","Spotted",15],["gold","Golden collar",30],["glow","Glow",60]];
let checkpoint=null,progress=saved.progress&&typeof saved.progress==='object'?saved.progress:{},storageWarning=false;
function keyFor(l,d=localDay()){return l===-1?'daily:'+d:l===-2?'endless:'+d:'level:'+l}
for(const old of [saved.classicCheckpoint,saved.bigCheckpoint,saved.chefCheckpoint,saved.dailyCheckpoint,saved.checkpoint])if(old&&Array.isArray(old.history)){const k=keyFor(old.level,old.date);if(!progress[k])progress[k]=old}
function getCheckpoint(l,d=localDay()){return progress[keyFor(l,d)]||null}
function save(){
 const data={level,unlocked,bigUnlocked,chefUnlocked,done:[...done],sound,speed,haptics,skin,endlessSpec,endlessWins,progress,records,dailyRecords};
 try{localStorage.setItem('picnic-v1',JSON.stringify(data));storageWarning=false}
 catch(e){storageWarning=true;$('message').textContent='Device storage is full. This move may not survive reopening.'}
}
function persist(){
 checkpoint={level,date:level<0?date:null,state:copy(state),history:copy(history),finished,stats:{...stats}};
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
let lastBuzz=0;function buzz(){if(haptics&&navigator.vibrate&&Date.now()-lastBuzz>180){lastBuzz=Date.now();try{navigator.vibrate(8)}catch{}}}
function tone(freq=440){if(!sound)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='triangle';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*.72,t+.075);g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.085)}catch{}}
const copy=o=>JSON.parse(JSON.stringify(o));
function start(l,resume=null,day=localDay()){run++;queued=[];level=l;date=day;info=l===-2?buildEndless(date):l===-1?buildDaily(date):build(l);if(l===-2)endlessSpec=day;hideCritter();let restored=resume&&resume.level===l&&(l>=0||resume.date===date)&&validSnapshot(info,resume.state);state=restored?copy(resume.state):{board:info.board.slice(),lanes:copy(info.lanes),tray:[],capacity:info.slots,...(info.locks?{locks:info.locks}:{})};history=restored&&Array.isArray(resume.history)?resume.history.filter(h=>validSnapshot(info,h)):[];stats=restored&&resume.stats?{...resume.stats}:{moves:history.length,hints:0,undos:0,tracked:!restored||history.length===0};busy=false;finished=false;$('board').style.setProperty('--grid',Math.sqrt(info.board.length));$('board').classList.toggle('large',l>=48||l<0);$('board').replaceChildren(...info.board.map(c=>{let el=document.createElement('div');el.className='pixel'+(c?'':' empty');if(c)el.style.setProperty('--c',colors[c][1]);return el}));$('level').textContent=l===-2?'Endless':l===-1?'Daily':String(l+1).padStart(2,'0');$('dish').textContent=info.name;$('difficulty').textContent=l===-2?'Endless · '+date.split(':')[0]:l===-1?'Daily · '+date.slice(5):l>=68?info.world+' · '+info.size+'×'+info.size:l>=60?'Chef’s Table · '+info.size+'×'+info.size:l<3?'First bites':l<12?'Casual picnic':l<24?'Brain food':l<36?'Master chef':l<48?'Picnic expert':l<54?'Big Picnic · '+info.size+'×'+info.size:'Big Picnic · Hidden stacks';$('message').textContent=restored&&history.length?'Welcome back! Your puzzle is saved.':(info.locks&&Object.keys(info.locks).length)?'Eat the exposed key pixel to release the locked bites.':(l>=50||l<0)?'Two-color ants eat their first color, then the second.':'Pick an ant. Match colors from the outside in.';settle(0,true);persist();render()}
function tokenText(t){return colors[t.color][0]+(t.next?' → '+colors[t.next.color][0]:'')}
function tokenStyle(el,t){el.style.setProperty('--c',colors[t.color][1]);if(t.next){el.classList.add('dual');el.style.setProperty('--next',colors[t.next.color][1])}}
function card(t,active,lane){if(!t){let e=document.createElement('div');e.className=active?'basket empty':'preview empty';e.textContent='—';return e}let el=document.createElement(active?'button':'div');el.className=active?'basket':'preview';tokenStyle(el,t);if(active){el.innerHTML='<span class="basket-top">'+critterHTML()+'<b>'+t.n+(t.next?'<small class="second-count">+'+t.next.n+'</small>':'')+'</b></span><small>'+tokenText(t)+'</small>';el.setAttribute('aria-label',tokenText(t)+' ant, '+t.n+' pixels'+(t.next?', then '+t.next.n+' pixels':''));const pending=queued.filter(j=>j===lane).length;el.disabled=finished||(!busy&&state.tray.length>=state.capacity)||(busy&&(queued.length>=3||pending>=state.lanes[lane].length));if(pending){el.classList.add('queued');el.dataset.queue=pending+' queued'}el.onclick=()=>busy?queuePick(lane):play(lane)}else el.textContent=tokenText(t)+' · '+t.n+(t.next?'+'+t.next.n:'');return el}
function mysteryCard(){const el=document.createElement("div");el.className="preview covered";el.textContent="? · Mystery";return el}
function updateProgress(){let left=state.board.filter(Boolean).length+pendingVisuals.size,pct=Math.round(100*(1-left/info.total));$('progress').textContent=pct+'% cleared';$('remaining').textContent=left+' left';$('bar').style.width=pct+'%'}
function render(){updateProgress();$('slotcount').textContent=state.tray.length+' / '+state.capacity;$('slots').style.gridTemplateColumns='repeat('+state.capacity+', minmax(0,1fr))';$('slots').replaceChildren(...Array.from({length:state.capacity},(_,i)=>{let t=state.tray[i],el=document.createElement('div');el.className='slot'+(t?' filled':'');if(t){tokenStyle(el,t);el.innerHTML=critterHTML()+'<span>'+t.n+(t.next?'<small class="second-count">+'+t.next.n+'</small>':'')+'</span><span class="basketLabel">'+tokenText(t)+'</span>';el.setAttribute('aria-label',tokenText(t)+' '+t.n+' remaining'+(t.next?', then '+t.next.n:''))}else el.textContent='+';return el}));$('lanes').style.gridTemplateColumns='repeat('+state.lanes.length+', minmax(0,1fr))';$('lanes').replaceChildren(...state.lanes.map((all,i)=>{const ts=all.slice(queued.filter(j=>j===i).length);let l=document.createElement('div');l.className='lane';let third=info.covered&&ts[2]?document.createElement('div'):card(ts[2],false,i);if(info.covered&&ts[2]){third.className='preview covered';third.textContent='? · '+(ts.length-2)+' more'}l.append(card(ts[0],true,i),info.mystery&&ts[1]?mysteryCard():card(ts[1],false,i),third);return l}));$('undo').disabled=!history.length||busy;$('levels').disabled=busy;$('daily').disabled=busy;$('restart').disabled=busy;$('gallery').disabled=busy;$('settings').disabled=busy;$('help').disabled=busy;$('hint').disabled=busy||finished;$('speed').textContent=(speed+'×')+' Speed';Array.from($('board').children).forEach((el,i)=>{el.classList.toggle('gone',!state.board[i]&&!!info.board[i]&&!pendingVisuals.has(i));el.classList.toggle('locked-bite',!!state.board[i]&&!!state.board[info.locks?.[i]]);el.classList.toggle('key-bite',!!state.board[i]&&Object.values(info.locks||{}).includes(i))});$('platter').dataset.skin=skin;document.querySelector('.app').dataset.skin=skin;$('queueStatus').textContent=queued.length?queued.length+' queued':busy?'Marching…':''}
function antMarkup(){return '<span class="ant-body"><span class="ant-legs"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="ant-abdomen"></span><span class="ant-thorax"></span><span class="ant-head"></span><span class="ant-feelers"></span></span>'}
function critterHTML(){return '<span class="critter-icon mini-ant" aria-hidden="true">'+antMarkup()+'</span>'}
function hideCritter(){
 pendingVisuals.clear();$('marchers')?.replaceChildren();$('crumbs')?.replaceChildren()
}
function biteCrumb(i,color){
 const cell=$('board').children[i],platter=$('platter'),p=platter.getBoundingClientRect(),r=cell.getBoundingClientRect();
 const crumb=document.createElement('span');crumb.className='crumb';crumb.style.cssText='--c:'+colors[color][1]+';left:'+(r.left+r.width/2-p.left-platter.clientLeft)+'px;top:'+(r.top+r.height/2-p.top-platter.clientTop)+'px';$('crumbs').append(crumb);setTimeout(()=>crumb.remove(),550)
}
async function animateBite(i,color,token){
 const cell=$('board').children[i];pendingVisuals.add(i);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){pendingVisuals.delete(i);cell.classList.add('gone');return}
 const path=antPath(state.board,i),platter=$('platter'),pr=platter.getBoundingClientRect(),b=$('board'),r0=b.children[0].getBoundingClientRect(),n=Math.sqrt(state.board.length),r1=b.children[1].getBoundingClientRect(),ry=b.children[n].getBoundingClientRect(),dx=r1.left-r0.left,dy=ry.top-r0.top;
 const x0=r0.left+r0.width/2-pr.left-platter.clientLeft,y0=r0.top+r0.height/2-pr.top-platter.clientTop,sz=Math.max(13,Math.min(25,dx*1.7));
 const ant=document.createElement('div');ant.className='march-ant';ant.style.setProperty('--c',colors[color][1]);ant.style.setProperty('--leg-time',Math.max(100,320/speed)+'ms');ant.style.setProperty('--leg-delay',-Math.max(100,320/speed)/2+'ms');ant.style.setProperty('--chomp-time',Math.max(80,240/speed)+'ms');ant.style.width=sz+'px';ant.style.height=sz*.58+'px';ant.innerHTML=antMarkup();$('marchers').append(ant);
 const points=path.map(([x,y])=>[Math.max(sz/2,Math.min(platter.clientWidth-sz/2,x0+x*dx)),Math.max(sz*.29,Math.min(platter.clientHeight-sz*.29,y0+y*dy))]);
 const frames=points.map(([x,y],j)=>{const a=points[Math.min(points.length-1,j+1)],z=points[j===points.length-1?Math.max(0,j-1):j];let angle=Math.atan2(a[1]-z[1],a[0]-z[0])*180/Math.PI;return {transform:'translate('+(x-sz/2)+'px,'+(y-sz*.29)+'px) rotate('+angle+'deg)',offset:points.length===1?0:j/(points.length-1)}});if(frames.length===1)frames.push({...frames[0],offset:1});
 const duration=Math.max(150,Math.min(2040,480+path.length*42)/speed);
 try{
  if(typeof ant.animate==='function'){const movement=ant.animate(frames,{duration,easing:'linear',fill:'forwards'});await movement.finished}
  else {ant.style.transform=frames[frames.length-1].transform;await new Promise(r=>setTimeout(r,duration))}
 }catch{}
 if(token!==run||!ant.isConnected)return;
 pendingVisuals.delete(i);cell.classList.add('gone');updateProgress();if(i%3===0)tone(360+i%19*13);buzz();biteCrumb(i,color);ant.classList.add('chewing');
 try{if(typeof ant.animate==='function')await ant.animate([{opacity:1},{opacity:1,offset:.55},{opacity:0}],{duration:Math.max(120,525/speed),fill:'forwards'}).finished;else await new Promise(r=>setTimeout(r,Math.max(120,525/speed)))}catch{}
 ant.remove()
}
function queuePick(lane){if(!busy||finished||queued.length>=3||queued.filter(x=>x===lane).length>=state.lanes[lane].length)return;queued.push(lane);render()}
async function play(lane){
 if(busy||finished)return;
 let prev=copy(state);if(!choose(state,lane))return;
 history.push(prev);stats.moves++;busy=true;let token=++run;render();$('message').textContent='Ants on the march…';let n=0;const original=state.board.slice(),marches=[];
 for(;;){
  if(token!==run)return;let i=one(state);if(i<0)break;n++;
  marches.push(animateBite(i,original[i],token));
  if(n%((level>=48||level===-1)?3:2)===1){render()}
  await new Promise(r=>setTimeout(r,Math.max(20,Math.round(((level>=48||level===-1)?80:120)/speed))))
 }
 await Promise.all(marches);if(token!==run)return;
 busy=false;hideCritter();settle(n);persist();if(finished)queued=[];render();if(!finished&&queued.length){const next=queued.shift();render();play(next)}
}
function settle(n,resuming=false){
 if(!state.board.some(Boolean)){
  finished=true;
  const earnedBefore=new Set(achievementList(done,records,dailyRecords).filter(a=>a.count>=a.target).map(a=>a.id));
  if(level>=0){done.add(level);if(level<48)unlocked=Math.max(unlocked,Math.min(47,level+1));else if(level<60)bigUnlocked=Math.max(bigUnlocked,Math.min(59,level+1));else if(level<68)chefUnlocked=Math.max(chefUnlocked,Math.min(67,level+1))}
  const arr=level===-2?{}:level===-1?dailyRecords:records,key=level<0?date:String(level),old=arr[key],clean=stats.tracked&&stats.hints===0&&stats.undos===0&&stats.moves>0;
  if(stats.tracked&&stats.moves>0&&(!resuming||!old))arr[key]={best:old?Math.min(old.best,stats.moves):stats.moves,clean:!!(clean||old?.clean)};else if(level===-1&&!old)arr[key]={best:stats.moves||history.length,clean:false};
  if(!resuming){if(level===-2)endlessWins++;tone(740);setTimeout(()=>tone(980),100);buzz()}
  $('message').textContent='Picnic cleared!';
  $('daily').classList.toggle('completed',!!dailyRecords[localDay()]);
  const newAwards=achievementList(done,records,dailyRecords).filter(a=>a.count>=a.target&&!earnedBefore.has(a.id));
  let description=level===-2?'Endless picnic complete · '+endlessWins+' cleared':level===-1?'Daily puzzle complete · '+dailyStreak(dailyRecords,localDay())+' day streak':info.name+' is all gone. Nicely done.';
  let badges='<div class="result-stats"><span><b>'+stats.moves+'</b> moves</span><span><b>'+stats.hints+'</b> hints</span><span><b>'+stats.undos+'</b> undos</span></div>'+(clean?'<p class="clean-medal">✦ Perfect picnic — no hints or undos!</p>':'')+(arr[key]?.best?'<p>Best: '+arr[key].best+' moves</p>':'');
  show('<div class="center"><div id="winArt" class="win-art"></div><h2>Picnic cleared!</h2><p>'+description+'</p>'+badges+(newAwards.length?'<div class="award-unlocked">Achievement unlocked: '+newAwards.map(a=>a.name).join(', ')+'</div>':'')+'</div><button class="primary" id="next">'+(level===-2?'New endless puzzle':level===-1||level===TOTAL-1?'Choose another puzzle':'Next puzzle')+'</button><button class="secondary" id="again">Play again</button>');
  $('winArt').append(makeThumbnail(info.board,false));if(!resuming){$('winArt').classList.add('pop-in');const conf=document.createElement('div');conf.className='celebration';conf.setAttribute('aria-hidden','true');for(let i=0;i<18;i++){const el=document.createElement('i');el.style.cssText='--x:'+Math.cos(i*2.4)*105+'px;--y:'+Math.sin(i*2.4)*90+'px;--delay:'+i*18+'ms;--c:'+Object.values(colors)[i%11][1];conf.append(el)}$('winArt').append(conf)}
  $('next').onclick=()=>{close();if(level===-2)newEndless(date.split(':')[0]);else if(level===-1||level===TOTAL-1)levels();else start(level+1,getCheckpoint(level+1))};
  $('again').onclick=()=>{close();start(level,null,date)}
 }
 else if(state.tray.length>=state.capacity||!state.lanes.some(l=>l.length)){finished=true;$('message').textContent='Tray jammed — undo or restart.';show('<h2>Tray jammed!</h2><p>Your baskets can’t reach their colors yet. Undo your last pick or try a new order.</p><button class="primary" id="retryUndo">Undo last pick</button><button class="secondary" id="retry">Restart puzzle</button>');$('retry').onclick=()=>{close();start(level,null,date)};$('retryUndo').onclick=()=>{close();undo()}}
 else if(!resuming)$('message').textContent=n?'Nice! '+n+' pixels munched.':'That color is still blocked. Try another basket.'
}
function undo(){if(busy||!history.length)return;state=history.pop();stats.undos++;finished=false;$('message').textContent='Last pick undone.';persist();render()}
function show(html){$('modalbody').innerHTML=html;if(!modal.open)modal.showModal()}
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
 content.innerHTML='<div class="collection-count"><strong>'+found+' / '+TOTAL+'</strong> pictures collected</div><div class="collection-track"><i style="width:'+found/TOTAL*100+'%"></i></div><label class="filter-label">Show <select id="galleryFilter"><option value="all">All artwork</option><option value="collected">Collected artwork</option><option value="classic">Classic Picnic</option><option value="big">Big Picnic</option><option value="chef">Chef’s Table</option>'+WORLDS.map((w,i)=>'<option value="world'+i+'">'+w[0]+'</option>').join('')+'</select></label><div class="art-gallery" id="artGallery"></div>';
 $('galleryFilter').value=filter;$('galleryFilter').onchange=()=>gallery('collection',$('galleryFilter').value);
 const list=Array.from({length:TOTAL},(_,i)=>i).filter(i=>filter==='all'||(filter==='collected'&&done.has(i))||(filter==='classic'&&i<48)||(filter==='big'&&i>=48&&i<60)||(filter==='chef'&&i>=60&&i<68)||(filter==='world'+Math.floor((i-68)/12)&&i>=68));
 if(!list.length){$('artGallery').innerHTML='<p class="collection-empty">Clear a puzzle to collect its artwork.</p>';return}
 for(const i of list){
  const unlocked=done.has(i),a=artPreview(i),el=document.createElement(unlocked?'button':'div');el.className='art-card '+(unlocked?'collected':'locked');el.append(makeThumbnail(a.board,!unlocked));const label=document.createElement('span');label.textContent=unlocked?a.name:'Level '+(i+1);el.append(label);
  const note=document.createElement('small');note.textContent=unlocked?(records[i]?.clean?'✦ Perfect':records[i]?.best?'Best '+records[i].best+' moves':'Collected'):'Not collected';el.append(note);
  if(unlocked)el.onclick=()=>artDetail(i,filter);$('artGallery').append(el)
 }
}
function artDetail(i,filter){
 const a=artPreview(i),record=records[i];
 show('<div class="menu-title"><h2>'+a.name+'</h2><button id="backGallery" class="iconbtn" aria-label="Back to collection">×</button></div><div id="detailArt" class="detail-art"></div><div class="center"><p>Level '+(i+1)+' · '+(record?.clean?'Perfect Picnic ✦':'Collected')+'</p>'+(record?.best?'<p>Personal best: '+record.best+' moves</p>':'')+'</div><button id="replayArt" class="primary">Play again</button><button id="backToGallery" class="secondary">Back to collection</button>');
 $('detailArt').append(makeThumbnail(a.board));$('backGallery').onclick=$('backToGallery').onclick=()=>gallery('collection',filter);
 $('replayArt').onclick=()=>{close();start(i,getCheckpoint(i)?.state?.board?.some(Boolean)?getCheckpoint(i):null)}
}
$('gallery').onclick=()=>gallery();
function dailyStart(){close();const day=localDay();start(-1,getCheckpoint(-1,day),day)}
function newEndless(mode){const seed=(Date.now()^Math.floor(Math.random()*0xffffffff))>>>0;const spec=mode+':'+seed;close();start(-2,null,spec)}
function levels(){
 const open=i=>i<48?i<=unlocked:i<60?i<=bigUnlocked:i<68?i<=chefUnlocked:newWorldOpen(i);
 const tile=i=>'<button data-l="'+i+'" '+(open(i)?'':'disabled')+' aria-label="Level '+(i+1)+(done.has(i)?', complete':'')+(records[i]?.clean?', perfect clear':'')+'" class="'+(i===level?'current ':done.has(i)?'done ':'')+(records[i]?.clean?'perfect':'')+'">'+(i+1)+(records[i]?.clean?'<i>✦</i>':done.has(i)?'<i>✓</i>':getCheckpoint(i)?.history?.length?'<i>◷</i>':'')+'</button>';
 const chapter=(title,sub,from,to)=>{const n=Array.from({length:to-from},(_,i)=>from+i),count=n.filter(i=>done.has(i)).length;return '<section class="chapter"><div class="chapter-title"><h3>'+title+'</h3><span>'+count+'/'+n.length+'</span></div><p>'+sub+'</p><div class="chapter-progress"><i style="width:'+100*count/n.length+'%"></i></div><div class="levelgrid">'+n.map(tile).join('')+'</div></section>'};
 const today=localDay(), completed=!!dailyRecords[today],streak=dailyStreak(dailyRecords,today);
 show('<div class="menu-title"><h2>Choose a puzzle</h2><button class="iconbtn" id="closeMenu" aria-label="Close level picker">×</button></div><p>'+done.size+' of '+TOTAL+' numbered puzzles completed</p><div class="daily-panel"><div><strong>Daily Picnic</strong><p>'+today+' · '+(completed?'Completed':'New challenge')+'<br>'+streak+' day streak</p></div><button class="primary" id="startDaily">'+(completed?'Replay':'Play')+'</button></div>'+'<section class="chapter endless-panel"><h3>Endless Picnic</h3><p>'+endlessWins+' cleared · A new recipe with every shuffle</p><div class="endless-options"><button data-mode="easy">Easy</button><button data-mode="medium">Medium</button><button data-mode="hard">Hard</button></div>'+(getCheckpoint(-2,endlessSpec)?.state?.board?.some(Boolean)?'<button class="secondary" id="resumeEndless">Resume unfinished puzzle</button>':'')+'</section>'+WORLDS.map((w,i)=>chapter(w[0],w[1],68+i*12,80+i*12)).join('')+chapter('Chef’s Table','31×31 · Five stacks and tight trays',60,68)+chapter('Big Picnic','23×23 and 27×27 · Two-color pals',48,60)+chapter('Classic Picnic','15×15 · Start with the basics',0,48)+'<button class="secondary" id="done">Close</button>');
 $('closeMenu').onclick=close;$('startDaily').onclick=()=>{if(completed){close();start(-1,null,today)}else dailyStart()};$('done').onclick=close;modal.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>newEndless(b.dataset.mode));if($('resumeEndless'))$('resumeEndless').onclick=()=>{close();start(-2,getCheckpoint(-2,endlessSpec),endlessSpec)};modal.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{close();const l=Number(b.dataset.l);start(l,getCheckpoint(l))})
}
$('daily').onclick=()=>{const today=localDay();if(dailyRecords[today]&&getCheckpoint(-1,today)?.finished){close();start(-1,null,today)}else dailyStart()};
$('undo').onclick=undo;$('levels').onclick=levels;$('restart').onclick=()=>{show('<h2>Restart this puzzle?</h2><p>Your current moves will be cleared.</p><button class="primary" id="yes">Restart</button><button class="secondary" id="no">Keep playing</button>');$('yes').onclick=()=>{close();start(level,null,date)};$('no').onclick=close};
$('speed').onclick=()=>{speed=speed===4?1:speed*2;save();render()};$('hint').onclick=()=>{stats.hints++;persist();const idx=hintMove(state);if(idx>=0){$('lanes').children[idx].querySelector('.basket')?.classList.add('hinted');$('message').textContent='Try the highlighted ant next.'}else $('message').textContent='Try undoing a pick to free your tray.'};
$('help').onclick=()=>{show('<h2>How to play</h2><p>Tap a colored ant at the front of any stack. Queue up to three more picks while the ants march. Its number is how many pixels it can munch.</p><p>Ants march out and eat matching pixels that can be reached from the outside. As layers disappear, new colors become available.</p><p>Blocked ants wait on the serving tray. Don’t fill every slot without freeing one! Clear every pixel to win.</p><p><strong>Big Picnic:</strong> striped ants eat their first color, then change to the second. In later levels, the third preview is concealed.</p><p><strong>Daily Picnic:</strong> a different locally dated puzzle each day. Complete it to build a streak. Mystery previews hide the next color until it reaches the front. Gold-outlined key bites release matching locked pixels. A perfect picnic means finishing without using hints or undo.</p><button id="got" class="primary">Let’s play</button>');$('got').onclick=close};
$('settings').onclick=()=>{show('<h2>Settings</h2><div class="settingrow"><span>Sound effects</span><button id="audio">'+(sound?'On':'Off')+'</button></div><div class="settingrow"><span>Animation speed</span><button id="rate">'+(speed+'×')+'</button></div><div class="settingrow"><span>Haptics (supported devices)</span><button id="haptic">'+(haptics?'On':'Off')+'</button></div><div class="settingrow"><label for="skin">Ant appearance</label><select id="skin">'+skins.map(([id,name,n])=>'<option value="'+id+'" '+(done.size<n?'disabled':'')+'>'+name+(done.size<n?' · '+n+' clears':'')+'</option>').join('')+'</select></div><p>Your last completed move, finished levels and undo history are saved on this device. Up to 10 recent unfinished puzzles are retained. Open in Safari and add to Home Screen to play like an app.</p><button class="secondary" id="checkUpdate">Check for updates</button><p id="updateResult" role="status"></p><button class="primary" id="closeSettings">Done</button><p style="font-size:12px;text-align:center">Version 2.0</p>');$('audio').onclick=()=>{sound=!sound;save();$('audio').textContent=sound?'On':'Off';if(sound)tone()};$('haptic').onclick=()=>{haptics=!haptics;save();$('haptic').textContent=haptics?'On':'Off';buzz()};$('skin').value=skin;$('skin').onchange=()=>{skin=$('skin').value;save();render()};$('rate').onclick=()=>{speed=speed===4?1:speed*2;save();$('rate').textContent=speed+'×';render()};$('checkUpdate').onclick=async()=>{const el=$('updateResult');el.textContent='Checking…';try{const r=await fetch('./version.json?'+Date.now(),{cache:'no-store'});if(!r.ok)throw Error();const data=await r.json();if(data.version==='2.0'){el.textContent='You’re up to date.'}else{el.textContent='Update available. Reopening…';const reg=await navigator.serviceWorker?.getRegistration();if(reg)await reg.update();location.reload()}}catch{el.textContent='Unable to check while offline.'}};$('closeSettings').onclick=close};modal.addEventListener('click',e=>{if(e.target===modal)close()});$('daily').classList.toggle('completed',!!dailyRecords[localDay()]);const initialDate=level===-2?endlessSpec:localDay();start(level,getCheckpoint(level,initialDate),initialDate);
}
