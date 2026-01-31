//first run 
npm istall 

//after you get a error is normal don't worry about it 
//run this
npm install -g electron-builder

electron-builder install-app-deps

//now build the front 
npm run build

//now go to the dist folder , to index.html file 
//go to the line 10 and 11 where we link the js and css 
//change the tow line with this 
//<script type="module" crossorigin src="./assets/index-DPjLQuHV.js"></script>
//<link rel="stylesheet" crossorigin href="./assets/index-sRbcyuoM.css">
//or just add a '.' before asset 


//no build your app 
npm run electron:build


