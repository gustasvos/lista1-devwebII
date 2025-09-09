import { createInterface } from "readline"

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
})

const exercicio6 = () => {
  rl.question("Digite o primeiro número (n1): ", (n1) => {
    rl.question("Digite o segundo número (n2): ", (n2) => {
      rl.question("Operação: ", (texto) => {

        let operacao = (n1, n2, op) => {
            if (op == 'soma') return n1 + n2
            else if (op == 'subtracao') return n1 - n2
            else {
                rl.close()
                return 'escolha entre soma ou subtracao'
            }
        }

        n1 = parseInt(n1)
        n2 = parseInt(n2)

        if (isNaN(n1) || isNaN(n2)) {
          console.log("Valores inválidos.")
        } else {
            let res = operacao(n1, n2, texto)
            console.log(`O resultado é: ${res}`)
        }

        rl.close()
      })
    })
  })
}

exercicio6()
