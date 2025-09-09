import { createInterface } from "readline"

// Cria a interface de leitura
const rl = createInterface({
  input: process.stdin,
  output: process.stdout
})

const exercicio2 = () => {
  rl.question("Idade: ", (idade) => {

    // conversão e verificação
    idade = parseInt(idade)
    if (isNaN(idade)) {
      console.log("Valor inválido.")
    } else {

      let faixaEtaria = ""
      if (idade >= 0 && idade < 15) {
        faixaEtaria = "Criança"
      } else if (idade >= 15 && idade < 30) {
        faixaEtaria = "Jovem"
      } else if (idade >= 30 && idade < 60) {
        faixaEtaria = "Adulto"
      } else if (idade >= 60) {
        faixaEtaria = "Idoso"
      }

      console.log(faixaEtaria)
    }

    rl.close()
  })
}

exercicio2()
