'use strict';

function ageIn (age) {
    
    const start = new Date(age);
    const end = Date.now();

    const diffMs = end - start; 
    const diffDays = Math.trunc((diffMs / (1000 * 60 * 60 * 24)) /365);

    if (diffDays >= 14) {
        return true;
    }


    if (diffDays < 14) {
        return false;
    }
}

console.log(ageIn("2007-01-25"));