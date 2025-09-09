import { createInterface } from "readline"

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
})

const exercicio7 = () => {
  rl.question("Data(dd/mm/aaaa): ", (data) => {
    let partes = data.split('/')

    // validação do formato da data
    if (partes.length !== 3) {
      console.log("Formato de data inválido. Por favor, digite no formato dd/mm/aaaa.")
      rl.close()
      return
    }

    // desestruturacao do array
    // atribui os valores a variaveis
    let [dia, mes, ano] = partes


    const meses = [
      "janeiro", "fevereiro", "março", "abril", "maio", "junho",
      "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
    ]

    // validação
    if (mes < 1 || mes > 12) {
      console.log("Mês inválido. Deve ser um mês entre 01 e 12.")
      rl.close()
      return
    }

    console.log(`${dia} de ${meses[mes - 1]} de ${ano}`)

    rl.close()
  })
}

exercicio7()
