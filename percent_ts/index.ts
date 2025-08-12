import readline from "readline";

function count(percent: number, val: number): number {
    const x: number = percent / 100;
    const res: number = x * val

    return res;
}
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("percentage : ", (percentage) => {
    if(isNaN(parseInt(percentage))){
        console.log("please put a number");
        rl.close();
        return;
    }
    rl.question("out of : ", (value) => {
        if(isNaN(parseInt(value))){
            console.log("please input a number");
            rl.close();
            return;
        }

        console.log(`${percentage}% of ${value} = ${count(parseInt(percentage), parseInt(value))}`)
        rl.close();
    })
})