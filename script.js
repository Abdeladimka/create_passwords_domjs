document.querySelector('button').addEventListener('click', function() {
    let part1 = [];
    let part2 = [];
    let part3 = [];
    let part4 = [];

   let cardArray = [
        '0','1','2','3','4','5','6','7','8','9',
        'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z',
        'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
        '!','@','#','$','%','^','&','*','(',')','-','_','=','+','[',']','{','}',';','<','>','?','/','~'
    ];

    for (let i = 0; i < 10; i++) {
        part1.push(cardArray[Math.floor(Math.random() * cardArray.length)]);
        part2.push(cardArray[Math.floor(Math.random() * cardArray.length)]);
        part3.push(cardArray[Math.floor(Math.random() * cardArray.length)]);
        part4.push(cardArray[Math.floor(Math.random() * cardArray.length)]);
    }

    // Construction du numéro final (ex : "1234 5678 9012 3456")
    let finalnumber = `${part1.join("")}${part2.join("")}${part3.join("")}${part4.join("")}`;

    // Affichage du résultat dans un élément avec la classe .box
    document.querySelector('.box').textContent = finalnumber;
});
