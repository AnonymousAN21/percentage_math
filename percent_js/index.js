const readline = require('readline')

const count = (percent, value) => {
    return (percent / 100) * value;
}


const rl = readline.createInterface({input: process.stdin, output: process.stdout})

rl.question("percentage : ", (percent) => {
    if(isNaN(percent)){
        console.log("must be number");
        rl.close()
        return;
    }
    rl.question("out of : ", (value => {
        if(isNaN(value)){
            console.log("must be number");
            rl.close()
            return;
        }

        console.log(`${percent}% of ${value} = ${count(percent, value)}`);
        rl.close()
    }))
})

