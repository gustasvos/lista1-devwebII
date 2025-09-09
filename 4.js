import { createInterface } from "readline"

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
})

const exercicio4 = () => {
  rl.question("Deseja rastreamento? (S-Sim e N-Não): ", ras => {
    let taxa
    if (ras === "S" || ras === "s") {
      taxa = 200.00
    } else if (ras === "N" || ras === "n") {
      taxa = 0.0
    } else {
      console.log("Resposta inválida, escolha entre S ou N.")
      rl.close()
      return
    }

    rl.question("Qual região? 1=Sul; 2=Sudeste; 3=Centro-Oeste: ", r => {
      rl.question("Distância (km): ", d => {
        rl.question("Quantidade de peças: ", p => {
          d = parseFloat(d)
          p = parseInt(p)

          function frete(pecas, regiao, distancia) {
            let valor = 0
            let desconto = 0

            if (regiao == 1) {
              if (pecas <= 1000) valor = 1 * pecas
              else {
                desconto = 0.10
                valor = (1 * pecas) - ((1 * pecas) * desconto)
              }
            } else if (regiao == 2) {
              if (pecas <= 1000) valor = 1.2 * pecas
              else {
                desconto = 0.12
                valor = (1.2 * pecas) - ((1.2 * pecas) * desconto)
              }
            } else if (regiao == 3) {
              if (pecas <= 1000) valor = 1.3 * pecas
              else {
                desconto = 0.13
                valor = (1.3 * pecas) - ((1.3 * pecas) * desconto)
              }
            }
            return valor
          }

          let valorFrete = frete(p, r, d)
          let total = valorFrete + taxa

          console.log(`Taxa de rastreamento: ${taxa}`)
          console.log(`Valor do frete pelas peças: ${valorFrete.toFixed(2)}`)
          console.log(`Total do frete: ${total.toFixed(2)}`)

          rl.close()
        })
      })
    })
  })
}

exercicio4()
