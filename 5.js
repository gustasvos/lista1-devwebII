import { createInterface } from "readline"

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
})

const exercicio5 = () => {
  rl.question("Código: ", codigo => {
    rl.question("Número de horas trabalhadas no mês: ", horasTrabalhadas => {
      rl.question("Turno de trabalho (M - matutino, V - vespertino, N - noturno): ", turno => {
        rl.question("Categoria (F - funcionário, G - gerente): ", categoria => {
          rl.question("Salário mínimo: ", salarioMinimo => {

            codigo = parseInt(codigo)
            horasTrabalhadas = parseInt(horasTrabalhadas)
            salarioMinimo = parseFloat(salarioMinimo)

            const valorHora = (turno, categoria, salarioMin) => {
                let valor = 0
                if (categoria == 'G') {
                    if (turno == 'M' || turno == 'V') {
                        valor = salarioMin * 0.04
                    }
                    else return valor = salarioMin * 0.04
                }
                else if (categoria == 'F') {
                    if (turno == 'M' || turno == 'V') {
                        valor = salarioMin * 0.01
                    }
                    else valor = salarioMin * 0.02
                }
                return valor
            }

            const salInicial = (valorHora, horasTrab) => {
                return valorHora * horasTrab
            }

            const auxAlimentacao = (inicial) => {
                if (inicial <= 800.00) return 0.25 * inicial
                else if (inicial <= 1200.00) return 0.20 * inicial
                else return 0.15 * inicial
            }

            let valorH = valorHora(turno, categoria, salarioMinimo)
            let saI = salInicial(valorH, horasTrabalhadas)
            let ali = auxAlimentacao(saI)

            console.log(`Código: ${codigo}`)
            console.log(`Horas trabalhadas: ${horasTrabalhadas}`)
            console.log(`Valor da hora trabalhada: ${valorH}`)
            console.log(`Salário inicial: ${salInicial(valorH, horasTrabalhadas)}`)
            console.log(`Salário final: ${saI + ali}`)


            rl.close()
          })
        })
      })
    })
  })
}

exercicio5()
