console.log('Learning Modules');


import {som as add, sub as minus} from './calc.js'

//import {default as nameTo} from './whoami.js'

import nameTo from './whoami.js'

console.log(add(23, 23));

console.log(minus(23, 21));
console.log(nameTo());

