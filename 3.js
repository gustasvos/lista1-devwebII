import { createInterface } from "readline"

// Cria a interface de leitura
const rl = createInterface({
  input: process.stdin,
  output: process.stdout
})

const exercicio3 = () => {
    rl.question("Nota 1: ", nota1 => {
        rl.question("Nota 2: ", nota2 => {
            rl.question("Nota 3: ", nota3 => {

                // converter pra inteiros
                nota1 = parseInt(nota1)
                nota2 = parseInt(nota2)
                nota3 = parseInt(nota3)

                if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) console.log("Valores inválidos.")
                else {
                    let peso1 = 2
                    let peso2 = 2
                    let peso3 = 6
                    let media = ((peso1*nota1) + (peso2*nota2) + (peso3*nota3)) / (peso1+peso2+peso3)

                    // saidas
                    if (media < 5) console.log(`A média do aluno é = ${media} e sua classificação é F`)
                    else if (media < 6) console.log(`A média do aluno é = ${media} e sua classificação é E`)
                    else if (media < 7) console.log(`A média do aluno é = ${media} e sua classificação é D`)
                    else if (media < 8) console.log(`A média do aluno é = ${media} e sua classificação é C`)
                    else if (media < 9) console.log(`A média do aluno é = ${media} e sua classificação é B`)
                    else console.log(`A média do aluno é = ${media} e sua classificação é A`)
                }
                rl.close()
            })
        })
    })
}

exercicio3()